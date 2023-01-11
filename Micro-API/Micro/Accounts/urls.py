from rest_framework.routers import DefaultRouter
from django.urls import path
from .viewsets import (
    FacebookLogin, 
    GoogleLogin, 
    MicrosoftLogin
)

urlpatterns = [
    path('facebook/', FacebookLogin.as_view(), name='facebook'),
    path('google/', GoogleLogin.as_view(), name='google'),
    path('microsoft/', MicrosoftLogin.as_view(), name='microsoft'),
]
