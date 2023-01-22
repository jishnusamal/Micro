from django.contrib.auth import get_user_model
from rest_framework import serializers
from uuid import uuid4

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(min_length=8, write_only=True)
    class Meta:
        model = User
        fields = '__all__'
        read_only_fields = ['id']
        
    def create(self, validated_data):
        user = User(
            email=validated_data['email'],
            username=validated_data['username'],
            password=validated_data['password']
        )

        user.set_password(validated_data['password'])
        user.is_active=True
        user.save()
        return user
    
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
