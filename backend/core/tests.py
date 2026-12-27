from rest_framework.test import APITestCase

from core.models import CustomUser

REGISTER_URL = '/api/v1/auth/register/'
LOGIN_URL = '/api/v1/auth/login/'
ME_URL = '/api/v1/auth/me/'


class AccountTests(APITestCase):
    def setUp(self):
        self.user = CustomUser.objects.create_user('jane@example.com', 'green-plant-42', currency='CAD')

    def test_register_creates_account(self):
        data = {'email': 'New@example.com', 'password': 'green-plant-42', 'currency': 'PHP'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 201)
        self.assertNotIn('password', response.data)
        self.assertTrue(CustomUser.objects.filter(email='new@example.com').exists())

    def test_register_rejects_used_email(self):
        data = {'email': 'JANE@example.com', 'password': 'green-plant-42', 'currency': 'CAD'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)

    def test_register_rejects_weak_password(self):
        data = {'email': 'new@example.com', 'password': '12345', 'currency': 'CAD'}
        response = self.client.post(REGISTER_URL, data)
        self.assertEqual(response.status_code, 400)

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
