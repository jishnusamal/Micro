from django.shortcuts import get_object_or_404, redirect
from django.http import HttpResponseNotFound
from rest_framework import viewsets, permissions, response
from .models import ShortURL
from .serializers import ShortURLSerializer

class URLViewSet(viewsets.ModelViewSet):
    '''
        A viewset containing long urls with their slug for short url.
    '''
    model = ShortURL
    # queryset = ShortURL.objects.all()
    serializer_class = ShortURLSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = 'id'
    
    def create(self,request):
        obj = ShortURLSerializer(data=request.data)
        if obj.is_valid():
            obj.save(owner=request.user)
            return response.Response(obj.data)
    
    def get_queryset(self):
        qs = ShortURL.objects.filter(owner=self.request.user)
        return qs


def redir(request, slug):
    obj = get_object_or_404(ShortURL, slug=slug)
    if obj.active:
        return redirect(obj.LongURL)
    else:
        return HttpResponseNotFound('<h1>Not Found</h1>', status=404)