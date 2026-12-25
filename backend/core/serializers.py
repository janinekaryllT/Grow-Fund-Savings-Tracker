from rest_framework import serializers

from core.models import CustomUser


class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ['id', 'email', 'password', 'currency']

    def validate_email(self, value):
        value = value.lower()
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError('An account with that email already exists.')
        return value

    def create(self, validated_data):
        return CustomUser.objects.create_user(**validated_data)