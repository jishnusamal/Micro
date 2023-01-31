from rest_framework.routers import DefaultRouter
from django.urls import path
from .viewsets import (
    FacebookLogin, 
    GoogleLogin, 
    MicrosoftLogin,
    FacebookConnect, 
    GoogleConnect, 
    MicrosoftConnect,
)
from dj_rest_auth.registration.views import (
    # VerifyEmailView, 
    SocialAccountListView, 
    SocialAccountDisconnectView
)

app_name = 'oauth'

urlpatterns = [
    path('', SocialAccountListView.as_view(), name='social_account_list'),
    path('<int:pk>/disconnect/', SocialAccountDisconnectView.as_view(), name='social_account_disconnect'),
    path('facebook/', FacebookLogin.as_view(), name='facebook'),
    path('google/', GoogleLogin.as_view(), name='google'),
    path('microsoft/', MicrosoftLogin.as_view(), name='microsoft'),
    path('connect/facebook/', FacebookConnect.as_view(), name='facebook-connect'),
    path('connect/google/', GoogleConnect.as_view(), name='google-connect'),
    path('connect/microsoft/', MicrosoftConnect.as_view(), name='microsoft-connect'),
]
