from django.contrib import admin
# from .models import User
from django.contrib import admin
from django.contrib.auth import get_user_model
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .forms import UserCreationForm, UserChangeForm

User = get_user_model()

class UserAdmin(BaseUserAdmin):
    form = UserChangeForm
    add_form = UserCreationForm

    list_filter = ()
    search_fields = ('email',)
    ordering = ('email',)
    filter_horizontal = ()

# admin.site.unregister(get_user_model())
# admin.site.unregister(Group)
# Now register the new UserAdmin...
admin.site.register(User, UserAdmin)
