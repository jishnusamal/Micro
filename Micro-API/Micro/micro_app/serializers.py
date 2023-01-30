from rest_framework import serializers
from Accounts.serializers import UserSerializer
from .models import ShortURL

class ShortURLSerializer(serializers.ModelSerializer):
    alias = serializers.ListField()
    class Meta:
        model = ShortURL
        fields = '__all__'
        read_only_fields = ['id', 'owner', 'created_at', 'modified_at']