# wishlist/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WishlistViewSet, WishlistItemViewSet

router = DefaultRouter()
router.register(r'wishlists', WishlistViewSet)
router.register(r'wishlistitems', WishlistItemViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
