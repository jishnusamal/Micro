from rest_framework import serializers
from Accounts.serializers import UserSerializer
from .models import ShortURL

class ShortURLSerializer(serializers.ModelSerializer):
    class Meta:
        model = ShortURL
        fields = '__all__'
        read_only_fields = ['id', 'owner', 'created_at', 'modified_at']
        
    # def save(self):
    #     obj =  ShortURL.objects.create(owner=self.owner, LongURL=self.validated_data['LongURL'], slug=self.validated_data['slug'])
    #     obj.save() 
    #     return obj