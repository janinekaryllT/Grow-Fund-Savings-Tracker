from datetime import timedelta
from unittest.mock import patch

from django.contrib.auth.tokens import default_token_generator
from django.core import mail
from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase

from core.models import CustomUser

REGISTER_URL = '/api/v1/auth/register/'
LOGIN_URL = '/api/v1/auth/login/'
ME_URL = '/api/v1/auth/me/'
REFRESH_URL = '/api/v1/auth/token/refresh/'
FORGOT_URL = '/api/v1/auth/password/forgot/'
RESET_URL = '/api/v1/auth/password/reset/'

NEW_ACCOUNT = {
    'first_name': 'Sam',
    'last_name': 'Green',
    'email': 'New@gmail.com',
    'password': 'green-plant-42',
    'currency': 'PHP',
}


class AccountTests(APITestCase):
    def setUp(self):
        self.user = CustomUser.objects.create_user('jane@gmail.com', 'green-plant-42', currency='CAD')

    def test_register_creates_account(self):
        response = self.client.post(REGISTER_URL, NEW_ACCOUNT)
        self.assertEqual(response.status_code, 201)
        self.assertNotIn('password', response.data)
        user = CustomUser.objects.get(email='new@gmail.com')
        self.assertEqual(user.first_name, 'Sam')
        self.assertEqual(user.last_name, 'Green')

    def test_register_needs_first_and_last_name(self):
        for field in ['first_name', 'last_name']:
            response = self.client.post(REGISTER_URL, {**NEW_ACCOUNT, field: ''})
            self.assertEqual(response.status_code, 400)
            self.assertIn(field, response.data)

    def test_register_rejects_used_email(self):
        data = {**NEW_ACCOUNT, 'email': 'JANE@gmail.com'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.data)

    def test_register_only_accepts_known_email_providers(self):
        for email in ['sam@sample.com', 'sam@gmial.com', 'sam@gmail.com.sample.com']:
            response = self.client.post(REGISTER_URL, {**NEW_ACCOUNT, 'email': email})
            self.assertEqual(response.status_code, 400, email)
            self.assertEqual(response.data['email'][0], 'Enter a valid email address.')

    def test_accounts_with_other_emails_can_still_log_in(self):
        CustomUser.objects.create_user('sam@example.com', 'green-plant-42', currency='CAD')
        response = self.client.post(LOGIN_URL, {'email': 'sam@example.com', 'password': 'green-plant-42'})
        self.assertEqual(response.status_code, 200)

    def test_register_rejects_weak_password(self):
        data = {**NEW_ACCOUNT, 'password': '12345'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)
        self.assertIn('password', response.data)

    def test_login_gives_working_token(self):
        response = self.client.post(LOGIN_URL, {'email': 'jane@gmail.com', 'password': 'green-plant-42'})
        self.assertEqual(response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {response.data["access"]}')
        response = self.client.get(ME_URL)
        self.assertEqual(response.data['email'], 'jane@gmail.com')

    def test_login_rejects_wrong_password(self):
        response = self.client.post(LOGIN_URL, {'email': 'jane@gmail.com', 'password': 'wrong'})
        self.assertEqual(response.status_code, 401)

    def test_profile_needs_login(self):
        response = self.client.get(ME_URL)
        self.assertEqual(response.status_code, 401)

    def test_profile_can_be_changed_but_not_email(self):
        self.client.force_authenticate(self.user)
        data = {'first_name': 'Jane', 'last_name': 'Green', 'currency': 'PHP', 'email': 'other@gmail.com'}
        response = self.client.patch(ME_URL, data)
        self.assertEqual(response.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, 'Jane')
        self.assertEqual(self.user.last_name, 'Green')
        self.assertEqual(self.user.currency, 'PHP')
        self.assertEqual(self.user.email, 'jane@gmail.com')

    def test_profile_names_cannot_be_empty(self):
        self.client.force_authenticate(self.user)
        for field in ['first_name', 'last_name']:
            response = self.client.patch(ME_URL, {field: ''})
            self.assertEqual(response.status_code, 400, field)


class PasswordResetTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.user = CustomUser.objects.create_user('jane@gmail.com', 'green-plant-42', currency='CAD')

    def reset(self, **changes):
        token = default_token_generator.make_token(self.user)
        data = {'user_id': self.user.pk, 'token': token, 'password': 'tall-tree-77', **changes}
        return self.client.post(RESET_URL, data)

    def log_in(self, password):
        return self.client.post(LOGIN_URL, {'email': 'jane@gmail.com', 'password': password})

    def test_link_in_the_email_changes_the_password_once(self):
        response = self.client.post(FORGOT_URL, {'email': 'JANE@gmail.com'})
        self.assertEqual(response.status_code, 204)
        self.assertEqual(mail.outbox[0].to, ['jane@gmail.com'])
        link = next(line for line in mail.outbox[0].body.splitlines() if '/reset-password/' in line)
        user_id, token = link.split('/')[-2:]
        self.assertEqual(self.reset(user_id=user_id, token=token).status_code, 204)
        self.assertEqual(self.log_in('tall-tree-77').status_code, 200)
        self.assertEqual(self.log_in('green-plant-42').status_code, 401)
        self.assertEqual(self.reset(user_id=user_id, token=token).status_code, 400)

    def test_unknown_email_gets_the_same_answer_but_no_email(self):
        response = self.client.post(FORGOT_URL, {'email': 'nobody@gmail.com'})
        self.assertEqual(response.status_code, 204)
        self.assertEqual(len(mail.outbox), 0)

    def test_only_five_emails_can_be_asked_for_per_hour(self):
        for _ in range(5):
            self.assertEqual(self.client.post(FORGOT_URL, {'email': 'jane@gmail.com'}).status_code, 204)
        self.assertEqual(self.client.post(FORGOT_URL, {'email': 'jane@gmail.com'}).status_code, 429)
        self.assertEqual(len(mail.outbox), 5)

    def test_link_stops_working_after_one_hour(self):
        token = default_token_generator.make_token(self.user)
        later = timezone.localtime().replace(tzinfo=None) + timedelta(minutes=61)
        with patch.object(default_token_generator, '_now', return_value=later):
            self.assertEqual(self.reset(token=token).status_code, 400)

    def test_wrong_link_or_weak_password_is_refused(self):
        other = CustomUser.objects.create_user('sam@gmail.com', 'green-plant-42', currency='CAD')
        self.assertEqual(self.reset(token='wrong').status_code, 400)
        self.assertEqual(self.reset(user_id=other.pk).status_code, 400)
        self.assertEqual(self.reset(password='12345').status_code, 400)
        self.assertEqual(self.log_in('green-plant-42').status_code, 200)

    def test_new_password_logs_out_other_devices(self):
        tokens = self.log_in('green-plant-42').data
        self.assertEqual(self.client.post(REFRESH_URL, {'refresh': tokens['refresh']}).status_code, 200)
        self.reset()
        self.assertEqual(self.client.post(REFRESH_URL, {'refresh': tokens['refresh']}).status_code, 401)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {tokens["access"]}')
        self.assertEqual(self.client.get(ME_URL).status_code, 401)
