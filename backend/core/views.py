from django.conf import settings
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

from core.models import CustomUser
from core.serializers import (
    ForgotPasswordSerializer, RegisterSerializer, ResetPasswordSerializer, UserSerializer,
)

RESET_EMAIL = """Hello {name},

Open this link to choose a new password for Grow Fund:

{link}

The link works for 1 hour. If you didn't ask for this, you can ignore this email.
"""


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

class MeView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user


class ForgotPasswordThrottle(AnonRateThrottle):
    rate = '5/hour'


class ForgotPasswordView(generics.GenericAPIView):
    serializer_class = ForgotPasswordSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ForgotPasswordThrottle]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email'].lower()
        user = CustomUser.objects.filter(email=email, is_active=True).first()
        if user:
            token = default_token_generator.make_token(user)
            link = f'{settings.FRONTEND_URL}/reset-password/{user.pk}/{token}'
            message = RESET_EMAIL.format(name=user.first_name, link=link)
            send_mail('Reset your Grow Fund password', message, None, [user.email])
        return Response(status=204)


class ResetPasswordView(generics.GenericAPIView):
    serializer_class = ResetPasswordSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(status=204)
