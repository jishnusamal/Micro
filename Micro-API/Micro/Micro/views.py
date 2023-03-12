from django.shortcuts import render
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from rest_framework_simplejwt.token_blacklist.models import OutstandingToken, BlacklistedToken

def signup(request):
    return render(request, 'mail/signup.html', context={'fname': 'jishnu'})

class logout(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        token = RefreshToken(request.data['refresh'])
        token.blacklist()
        return Response("Successfully Logged Out", status=status.HTTP_200_OK)
    
class logout_all(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        tokens = OutstandingToken.objects.filter(user_id=request.user.id)
        for token in tokens:
            BlacklistedToken.objects.get_or_create(token=token)
        return Response("Logged Out from all Devices", status=status.HTTP_200_OK)