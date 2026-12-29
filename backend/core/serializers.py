from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from core.models import CustomUser

ALLOWED_EMAIL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'yahoo.ca', 'outlook.com', 'hotmail.com', 'live.com', 'icloud.com',
]


class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ['id', 'first_name', 'last_name', 'email', 'password', 'currency']
        extra_kwargs = {
            'first_name': {'required': True, 'allow_blank': False},
            'last_name': {'required': True, 'allow_blank': False},
        }

    def validate_email(self, value):
        value = value.lower()
        if value.split('@')[-1] not in ALLOWED_EMAIL_DOMAINS:
            raise serializers.ValidationError('Enter a valid email address.')
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError('An account with that email already exists.')
        return value

    def validate_password(self, value):
        validate_password(value)
        return value

    def create(self, validated_data):
        return CustomUser.objects.create_user(**validated_data)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'first_name', 'last_name', 'email', 'currency']
        read_only_fields = ['email']
        extra_kwargs = {
            'first_name': {'required': True, 'allow_blank': False},
            'last_name': {'required': True, 'allow_blank': False},
        }
