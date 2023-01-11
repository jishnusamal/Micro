from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class ShortURL(models.Model):
    owner = models.ForeignKey(User, default='jishnu@jishnupsamal.ml', on_delete=models.SET_DEFAULT, to_field='email')
    nickname = models.CharField(max_length=250)
    LongURL = models.URLField()
    slug = models.SlugField(unique=True)
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    modified_at = models.DateTimeField(auto_created=True)

    def short_url(self):
        return f"http://127.0.0.1:5064/{self.slug}"
