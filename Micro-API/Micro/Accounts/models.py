from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.dispatch import receiver
from django.db import models
from uuid import uuid4
from allauth.account.signals import user_signed_up
from .utils import verify_email, welcome_email

class CustomUserManager(BaseUserManager):
    def create_user(self, email, username, password, **extra_fields):
        """
        Creates and saves a User with the given email and password.
        """
        if not email:
            raise ValueError('Users must have an email address')

        user = self.model(
            email=self.normalize_email(email),
            username=username,
            password=password
        )
        user.set_password(password)
        extra_fields.setdefault('is_active', True)
        user.save(using=self._db)
        user.is_active = True
        verify_email(to=user.email, user=user)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, username, password=None):
        """
        Creates and saves a superuser with the given email, username and password.
        """
        user = self.create_user(
            email,
            password=password,
            username=username,
        )
        user.is_superuser = True
        user.is_active = True
        user.is_staff = True
        user.save(using=self._db)
        return user

class User(AbstractUser):
    objects = CustomUserManager()
    email = models.EmailField(unique=True, blank=False)
    # is_active = models.BooleanField("Active", default=True, help_text='Designates whether this user is active or not. Unselect this to prevent user from logging in.')
    is_verified = models.BooleanField("Verified", default=False, help_text='Designates whether this user has a verified email address or not.')
    token = models.UUIDField('Token', unique=True, null=True, blank=True)
    
    # @property
    def set_token(self):
        self.token = uuid4()
        return self.token

    @receiver(user_signed_up, dispatch_uid=str(uuid4()))
    def user_signed_up_(request,user,**kwargs):
        user.is_verified = True
        user.token = None
        welcome_email(user.email)
        user.save()
        
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

# def 