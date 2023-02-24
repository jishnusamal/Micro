from rest_framework import viewsets
from django.contrib.auth import get_user_model, views
from django.shortcuts import render, redirect
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from allauth.socialaccount.providers.facebook.views import FacebookOAuth2Adapter
from allauth.socialaccount.providers.google.views import GoogleOAuth2Adapter
from allauth.socialaccount.providers.microsoft.views import MicrosoftGraphOAuth2Adapter
from allauth.socialaccount.providers.twitter.views import TwitterOAuthAdapter
from allauth.socialaccount.providers.discord.views import DiscordOAuth2Adapter
from allauth.socialaccount.providers.oauth2.client import OAuth2Client
from dj_rest_auth.social_serializers import TwitterLoginSerializer, TwitterConnectSerializer
# from dj_rest_auth.social_serializers import 
from dj_rest_auth.views import PasswordResetView, PasswordResetConfirmView
from dj_rest_auth.registration.views import SocialLoginView, SocialConnectView
from dj_rest_auth.registration.serializers import SocialLoginSerializer
from .serializers import UserSerializer, PasswordChangeSerializer, PasswordResetSerializer
from .utils import welcome_email, verify_email
from uuid import UUID

User = get_user_model()

class UserViewSet(viewsets.ModelViewSet):
    serializer_class = UserSerializer
    
    def get_queryset(self):
        if self.request.user is not None:
            qs = User.objects.filter(email=self.request.user)
        else:
            qs = None
        return qs

class PasswordChangeAPIView(generics.UpdateAPIView):
    serializer_class = PasswordChangeSerializer
    def get_object(self, queryset=None):
        obj = self.request.user
        return obj

    def update(self, request, *args, **kwargs):
        self.object = self.get_object()
        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():
            # Check old password
            if not self.object.check_password(serializer.data.get("old_password")):
                return Response({"old_password": ["Wrong password."]}, status=status.HTTP_400_BAD_REQUEST)
            # set_password also hashes the password that the user will get
            self.object.set_password(serializer.data.get("new_password"))
            self.object.save()
            response = {
                'status': 'success',
                'code': status.HTTP_200_OK,
                'message': 'Password updated successfully',
                'data': []
            }
            return Response(response)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PasswordResetAPIView(PasswordResetView):
    '''
        Reset an User's Password
    '''
    # serializer_class = PasswordResetSerializer
    # lookup_field = 'token'
    
    # def get_queryset(self):
    #     if self.request.user is not None:
    #         qs = User.objects.filter(email=self.request.user)
    #     else:
    #         qs = None
    #     return qs
    
    # def update(self, request, *args, **kwargs):
    #     self.object = self.get_object()
    #     serializer = self.get_serializer(data=request.data)
    #     if serializer.is_valid():
    #         if self.object.token(serializer.data.get("token")):
    #             print(serializer.data.get("token"))
    #         response = {
    #             'status': 'success',
    #             'code': status.HTTP_200_OK,
    #             'message': 'Password reset successfull',
    #             'data': []
    #         }
    #         return Response(response)
    #     return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    pass
        
class FacebookLogin(SocialLoginView):
    adapter_class = FacebookOAuth2Adapter
    
class GoogleLogin(SocialLoginView):
    adapter_class = GoogleOAuth2Adapter
    client_class = OAuth2Client
    callback_url = 'https://127.0.0.1:5064/'
    # serializer_class = SocialLoginSerializer

    def get_serializer(self, *args, **kwargs):
        serializer_class = self.get_serializer_class()
        kwargs['context'] = self.get_serializer_context()
        return serializer_class(*args, **kwargs)
    
class MicrosoftLogin(SocialLoginView):
    adapter_class = MicrosoftGraphOAuth2Adapter
    client_class = OAuth2Client
    
class TwitterLogin(SocialLoginView):
    adapter_class = TwitterOAuthAdapter
    serializer_class = TwitterLoginSerializer
    client_class = OAuth2Client

class FacebookConnect(SocialConnectView):
    adapter_class = FacebookOAuth2Adapter
    client_class = OAuth2Client
    serializer_class = SocialLoginSerializer

class GoogleConnect(SocialConnectView):
    adapter_class = GoogleOAuth2Adapter
    client_class = OAuth2Client

class MicrosoftConnect(SocialConnectView):
    adapter_class = MicrosoftGraphOAuth2Adapter
    client_class = OAuth2Client

class TwitterConnect(SocialConnectView):
    adapter_class = TwitterOAuthAdapter
    serializer_class = TwitterConnectSerializer
    client_class = OAuth2Client
    
class DiscordConnect(SocialConnectView):
    adapter_class = DiscordOAuth2Adapter
    client_class = OAuth2Client
    callback_url = 'https://127.0.0.1:5064/'
    
class UserVerificationAPIView(APIView):
    """
    Verify the email of an user
    """
    def post(self, request):
        token = UUID(request.data['token'])
        user = User.objects.get(token=token)
        if user is not None:
            user.is_verified = True
            user.token = None
            welcome_email(user.email)
            user.save()
            return Response(data={"email": user.email, "is_verified": user.is_verified}, status=200)
        else:
            return Response(status=status.HTTP_400_BAD_REQUEST)

class ResendUserVerificationAPIView(APIView):
    def post(self, request):
        user = self.request.user
        if not user.is_verified:
            mail = verify_email(to=user.email, user=user)
            return Response(data={
                "email": user.email,
                "is_verified": user.is_verified,
                "mail_sent": mail,
            })
        else:
            return Response(data={
                "message": "User is already verified."
            })
        