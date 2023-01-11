from rest_framework import serializers
from Accounts.serializers import UserSerializer
from .models import ShortURL

class ShortURLSerializer(serializers.ModelSerializer):
    class Meta:
        model = ShortURL
        fields = ['id', 'LongURL', 'slug', 'owner']
        read_only_fields = ['id', 'owner']
        
    # def save(self):
    #     obj =  ShortURL.objects.create(owner=self.owner, LongURL=self.validated_data['LongURL'], slug=self.validated_data['slug'])
    #     obj.save() 
    #     return obj