from django.contrib import admin
from .models import ShortURL

class ShortURLAdmin(admin.ModelAdmin):
    list_display = ['id', 'LongURL', 'slug', 'owner', 'active']
    list_per_page = 50
    ordering = ['-created_at']
    search_fields = ['id', 'slug', 'owner']
    raw_id_fields = ['owner']
    readonly_fields = ['id', 'owner', 'created_at', 'modified_at']
    date_hierarchy = 'created_at'
    # sortable_by = ['created_at', 'modified_at']
    fieldsets = (
        (None, {
            'fields': ('id', 'nickname', 'owner', 'LongURL', 'slug', 'active')
        }),
        ('More Details', {
            'classes': ('collapse',),
            'fields': ('created_at', 'modified_at'),
        }),
    )
    

admin.site.register(ShortURL, ShortURLAdmin)
