from datetime import date
from decimal import Decimal

from django.test import TestCase

from core.models import CustomUser
from savings_app.models import Goal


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
