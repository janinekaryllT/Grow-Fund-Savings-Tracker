from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser
from django.db import models

# Create your models here.
class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('An email is required.')
        user = self.model(email=email.lower(), **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
class CustomUser(AbstractUser):
    username = None
    email = models.EmailField(unique=True)
    currency = models.CharField(max_length=3)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['currency']

    objects = CustomUserManager()
