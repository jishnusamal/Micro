from rest_framework.routers import DefaultRouter
from micro_app.viewsets import URLViewSet
from Accounts.viewsets import UserViewSet

router = DefaultRouter(trailing_slash=False)
router.register('urls', URLViewSet, 'urls')
router.register('users', UserViewSet, 'user')

urlpatterns = router.urls