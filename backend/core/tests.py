from rest_framework.test import APITestCase

from core.models import CustomUser

REGISTER_URL = '/api/v1/auth/register/'
LOGIN_URL = '/api/v1/auth/login/'
ME_URL = '/api/v1/auth/me/'

NEW_ACCOUNT = {
    'first_name': 'Sam',
    'last_name': 'Green',
    'email': 'New@example.com',
    'password': 'green-plant-42',
    'currency': 'PHP',
}


class AccountTests(APITestCase):
    def setUp(self):
        self.user = CustomUser.objects.create_user('jane@example.com', 'green-plant-42', currency='CAD')

    def test_register_creates_account(self):
        response = self.client.post(REGISTER_URL, NEW_ACCOUNT)
        self.assertEqual(response.status_code, 201)
        self.assertNotIn('password', response.data)
        user = CustomUser.objects.get(email='new@example.com')
        self.assertEqual(user.first_name, 'Sam')
        self.assertEqual(user.last_name, 'Green')

    def test_register_needs_first_and_last_name(self):
        for field in ['first_name', 'last_name']:
            response = self.client.post(REGISTER_URL, {**NEW_ACCOUNT, field: ''})
            self.assertEqual(response.status_code, 400)
            self.assertIn(field, response.data)

    def test_register_rejects_used_email(self):
        data = {**NEW_ACCOUNT, 'email': 'JANE@example.com'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.data)

    def test_register_rejects_weak_password(self):
        data = {**NEW_ACCOUNT, 'password': '12345'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)
        self.assertIn('password', response.data)

    def test_login_gives_working_token(self):
        response = self.client.post(LOGIN_URL, {'email': 'jane@example.com', 'password': 'green-plant-42'})
        self.assertEqual(response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {response.data["access"]}')
        response = self.client.get(ME_URL)
        self.assertEqual(response.data['email'], 'jane@example.com')

    def test_login_rejects_wrong_password(self):
        response = self.client.post(LOGIN_URL, {'email': 'jane@example.com', 'password': 'wrong'})
        self.assertEqual(response.status_code, 401)

    def test_profile_needs_login(self):
        response = self.client.get(ME_URL)
        self.assertEqual(response.status_code, 401)

    def test_profile_can_be_changed_but_not_email(self):
        self.client.force_authenticate(self.user)
        data = {'first_name': 'Jane', 'last_name': 'Green', 'currency': 'PHP', 'email': 'other@example.com'}
        response = self.client.patch(ME_URL, data)
        self.assertEqual(response.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, 'Jane')
        self.assertEqual(self.user.last_name, 'Green')
        self.assertEqual(self.user.currency, 'PHP')
        self.assertEqual(self.user.email, 'jane@example.com')

    def test_profile_names_cannot_be_empty(self):
        self.client.force_authenticate(self.user)
        for field in ['first_name', 'last_name']:
            response = self.client.patch(ME_URL, {field: ''})
            self.assertEqual(response.status_code, 400, field)
