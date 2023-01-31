from django.contrib.auth import get_user_model
from rest_framework import serializers
from uuid import uuid4
from .models import User

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(min_length=8, write_only=True)
    class Meta:
        model = User
        exclude = ['token']
        read_only_fields = ['id']
        
    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data['username'], 
            email=validated_data['email'],
            password=validated_data['password'],
        )
        # return user
    
    def update(self, instance, validated_data):
        instance.username = validated_data['username']
        instance.email = validated_data['email']
        instance.set_password(validated_data['password'])
        instance.is_active = True
        
        instance.save()
        return instance
    
class PasswordChangeSerializer(serializers.Serializer):
    model = User
    old_password = serializers.CharField(required=True, style={'input_type': 'password'})
    new_password = serializers.CharField(required=True, style={'input_type': 'password'})
    
class PasswordResetSerializer(serializers.Serializer):
    model = User
    token = serializers.UUIDField(format='hex_verbose',source='token')
    new_password = serializers.CharField(required=True)
