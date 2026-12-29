from datetime import date, timedelta
from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APITestCase

from core.models import CustomUser
from savings_app.models import Category, Goal, Transaction


def make_user(email):
    return CustomUser.objects.create_user(email, 'green-plant-42', currency='CAD')


def make_goal(user, **changes):
    details = {
        'name': 'Family trip',
        'target_amount': Decimal('1000'),
        'saving_amount': Decimal('50'),
        'frequency': 'weekly',
        'next_saving_date': date(2027, 1, 1),
    }
    details.update(changes)
    return Goal.objects.create(user=user, **details)


class GoalCalculationTests(TestCase):
    def setUp(self):
        self.user = make_user('jane@example.com')

    def add_entry(self, goal, kind, amount):
        goal.entries.create(kind=kind, amount=Decimal(amount), date=date(2026, 12, 1))

    def test_progress_counts_deposits_and_withdrawals(self):
        goal = make_goal(self.user)
        self.add_entry(goal, 'deposit', '300')
        self.add_entry(goal, 'withdrawal', '100')
        self.assertEqual(goal.saved_amount, 200)
        self.assertEqual(goal.remaining_amount, 800)
        self.assertEqual(goal.percent_saved, 20)
        self.assertFalse(goal.is_complete)

    def test_goal_is_complete_when_target_is_passed(self):
        goal = make_goal(self.user)
        self.add_entry(goal, 'deposit', '1200')
        self.assertTrue(goal.is_complete)
        self.assertEqual(goal.remaining_amount, 0)
        self.assertEqual(goal.percent_saved, 100)
        self.assertIsNone(goal.estimated_finish_date)

    def test_finish_date(self):
        goal = make_goal(self.user, target_amount=Decimal('140'))
        self.assertEqual(goal.estimated_finish_date, date(2027, 1, 15))

    def test_amount_needed(self):
        goal = make_goal(self.user, target_date=date(2027, 1, 15))
        self.assertEqual(goal.amount_needed, Decimal('333.34'))

    def test_amount_needed_without_target_date(self):
        goal = make_goal(self.user)
        self.assertIsNone(goal.amount_needed)

    def test_next_date_for_each_frequency(self):
        expected = {
            'weekly': date(2027, 1, 8),
            'biweekly': date(2027, 1, 15),
            'monthly': date(2027, 2, 1),
        }
        for frequency, next_date in expected.items():
            goal = make_goal(self.user, frequency=frequency)
            goal.move_to_next_date()
            self.assertEqual(goal.next_saving_date, next_date)

    def test_monthly_date_remembers_day_31(self):
        goal = make_goal(self.user, frequency='monthly', next_saving_date=date(2027, 1, 31))
        goal.move_to_next_date()
        self.assertEqual(goal.next_saving_date, date(2027, 2, 28))
        goal.move_to_next_date()
        self.assertEqual(goal.next_saving_date, date(2027, 3, 31))


class SavingApiTests(APITestCase):
    def setUp(self):
        self.user = make_user('jane@example.com')
        self.client.force_authenticate(self.user)
        self.goal = make_goal(self.user, next_saving_date=date(2026, 12, 1))
        self.confirm_url = f'/api/v1/goals/{self.goal.id}/confirm/'
        self.skip_url = f'/api/v1/goals/{self.goal.id}/skip/'

    def add_entry(self, kind, amount, day='2026-12-01'):
        data = {'goal': self.goal.id, 'kind': kind, 'amount': amount, 'date': day}
        return self.client.post('/api/v1/goal-entries/', data)

    def check_goal(self, saved, next_date):
        self.goal.refresh_from_db()
        self.assertEqual(self.goal.saved_amount, Decimal(saved))
        self.assertEqual(self.goal.next_saving_date, next_date)

    def test_withdrawal_cannot_be_more_than_saved(self):
        self.assertEqual(self.add_entry('deposit', 100).status_code, 201)
        self.assertEqual(self.add_entry('withdrawal', 101).status_code, 400)
        self.assertEqual(self.goal.saved_amount, 100)

    def test_used_deposit_cannot_be_deleted(self):
        deposit = self.add_entry('deposit', 100).data
        self.add_entry('withdrawal', 80)
        response = self.client.delete(f'/api/v1/goal-entries/{deposit["id"]}/')
        self.assertEqual(response.status_code, 400)
        self.assertEqual(self.goal.saved_amount, 20)

    def test_entry_date_cannot_be_in_the_future(self):
        day = date.today() + timedelta(days=10)
        self.assertEqual(self.add_entry('deposit', 100, day).status_code, 400)

    def test_confirm_adds_deposit_and_moves_date(self):
        response = self.client.post(self.confirm_url, {'due_date': '2026-12-01'})
        self.assertEqual(response.status_code, 200)
        self.check_goal('50', date(2026, 12, 8))

    def test_confirm_with_changed_amount(self):
        self.client.post(self.confirm_url, {'due_date': '2026-12-01', 'amount': '75.50'})
        self.check_goal('75.50', date(2026, 12, 8))

    def test_confirm_twice_counts_once(self):
        self.client.post(self.confirm_url, {'due_date': '2026-12-01'})
        response = self.client.post(self.confirm_url, {'due_date': '2026-12-01'})
        self.assertEqual(response.status_code, 409)
        self.check_goal('50', date(2026, 12, 8))

    def test_skip_moves_date_without_deposit(self):
        response = self.client.post(self.skip_url, {'due_date': '2026-12-01'})
        self.assertEqual(response.status_code, 200)
        self.check_goal('0', date(2026, 12, 8))

    def test_cannot_confirm_before_due_date(self):
        self.goal.next_saving_date = date.today() + timedelta(days=10)
        self.goal.save()
        response = self.client.post(self.confirm_url, {'due_date': self.goal.next_saving_date})
        self.assertEqual(response.status_code, 400)
        self.assertEqual(self.goal.saved_amount, 0)

    def test_goal_history_is_newest_first_and_only_for_that_goal(self):
        self.add_entry('deposit', 100, '2026-12-01')
        self.add_entry('withdrawal', 20, '2026-12-05')
        other_goal = make_goal(self.user, name='New bike')
        other_goal.entries.create(kind='deposit', amount=5, date=date(2026, 12, 3))
        response = self.client.get(f'/api/v1/goals/{self.goal.id}/entries/')
        self.assertEqual([entry['amount'] for entry in response.data], ['20.00', '100.00'])

    def test_goal_can_have_its_own_currency(self):
        url = f'/api/v1/goals/{self.goal.id}/'
        self.assertEqual(self.client.get(url).data['currency'], '')
        for currency in ['PHP', '']:
            response = self.client.patch(url, {'currency': currency}, format='json')
            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.data['currency'], currency)

    def test_transaction_includes_its_category_name_and_kind(self):
        category = Category.objects.create(user=self.user, name='Food', kind='expense')
        data = {'category': category.id, 'amount': 20, 'date': '2026-12-01'}
        response = self.client.post('/api/v1/transactions/', data)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data['category_name'], 'Food')
        self.assertEqual(response.data['kind'], 'expense')


class PrivacyTests(APITestCase):
    def setUp(self):
        self.owner = make_user('jane@example.com')
        self.other = make_user('sam@example.com')
        self.goal = make_goal(self.owner, next_saving_date=date(2026, 12, 1))
        self.entry = self.goal.entries.create(kind='deposit', amount=100, date=date(2026, 12, 1))
        self.category = Category.objects.create(user=self.owner, name='Food', kind='expense')
        self.transaction = Transaction.objects.create(
            user=self.owner, category=self.category, amount=20, date=date(2026, 12, 1),
        )
        self.lists = ['goals', 'goal-entries', 'categories', 'transactions']
        self.items = [
            f'goals/{self.goal.id}',
            f'goal-entries/{self.entry.id}',
            f'categories/{self.category.id}',
            f'transactions/{self.transaction.id}',
        ]

    def test_login_is_required(self):
        for path in self.lists + self.items:
            response = self.client.get(f'/api/v1/{path}/')
            self.assertEqual(response.status_code, 401, path)

    def test_lists_hide_other_peoples_data(self):
        self.client.force_authenticate(self.other)
        for path in self.lists:
            data = self.client.get(f'/api/v1/{path}/').data
            results = data['results'] if path == 'transactions' else data
            self.assertEqual(len(results), 0, path)

    def test_cannot_open_other_peoples_goal_history(self):
        url = f'/api/v1/goals/{self.goal.id}/entries/'
        self.assertEqual(self.client.get(url).status_code, 401)
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.get(url).status_code, 404)

    def test_cannot_open_change_or_delete_other_peoples_data(self):
        self.client.force_authenticate(self.other)
        for path in self.items:
            url = f'/api/v1/{path}/'
            self.assertEqual(self.client.get(url).status_code, 404, path)
            self.assertEqual(self.client.patch(url, {}).status_code, 404, path)
            self.assertEqual(self.client.delete(url).status_code, 404, path)

    def test_cannot_confirm_or_skip_other_peoples_goal(self):
        self.client.force_authenticate(self.other)
        for action in ['confirm', 'skip']:
            url = f'/api/v1/goals/{self.goal.id}/{action}/'
            response = self.client.post(url, {'due_date': '2026-12-01'})
            self.assertEqual(response.status_code, 404, action)

    def test_cannot_add_to_other_peoples_goal_or_category(self):
        self.client.force_authenticate(self.other)
        entry = {'goal': self.goal.id, 'kind': 'deposit', 'amount': 5, 'date': '2026-12-01'}
        self.assertEqual(self.client.post('/api/v1/goal-entries/', entry).status_code, 400)
        expense = {'category': self.category.id, 'amount': 5, 'date': '2026-12-01'}
        self.assertEqual(self.client.post('/api/v1/transactions/', expense).status_code, 400)

    def test_owner_can_open_own_data(self):
        self.client.force_authenticate(self.owner)
        for path in self.items:
            response = self.client.get(f'/api/v1/{path}/')
            self.assertEqual(response.status_code, 200, path)
