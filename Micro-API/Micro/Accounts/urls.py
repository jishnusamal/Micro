from rest_framework.routers import DefaultRouter
from django.urls import path
from .viewsets import (
    PasswordChangeAPIView,
    UserVerificationAPIView,
    ResendUserVerificationAPIView,
)

app_name = 'Accounts'

urlpatterns = [
    # path('verify/<uuid:token>/', UserVerificationView,name='verify'),
    path('verify/', UserVerificationAPIView.as_view(), name='verify-email'),
    path('verify/resend/', ResendUserVerificationAPIView.as_view(), name='resend-verify-email'),
    path('password/change/', PasswordChangeAPIView.as_view(), name='change-password'),
]
