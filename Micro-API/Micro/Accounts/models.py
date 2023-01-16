from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags

class UserManager(BaseUserManager):
    def create_user(self, email, username, password):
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
        user.is_active=True
        # send_mail(
        #     'Hi', 
        #     strip_tags('mail/signup.html'),
        #     'micro@byjishnupsamal.ml', 
        #     [user.email],
        #     html_message=render_to_string(
        #         'mail/signup.html', 
        #         context={
        #             'fname': user.username,
        #         }))
        user.save(using=self._db)
        return user

    def create_superuser(self, email, username, password=None):
        """
        Creates and saves a superuser with the given email, date of
        birth and password.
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
    objects = UserManager()
    email = models.EmailField(unique=True, blank=False)
    active = models.BooleanField(default=True)
    verified = models.BooleanField(default=False)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

# def 