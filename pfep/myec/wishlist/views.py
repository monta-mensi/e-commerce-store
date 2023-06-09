# wishlist/views.py

from rest_framework import viewsets
from .models import Wishlist, WishlistItem
from .serializer import WishlistSerializer, WishlistItemSerializer


class WishlistViewSet(viewsets.ModelViewSet):
    queryset = Wishlist.objects.all()
    serializer_class = WishlistSerializer


class WishlistItemViewSet(viewsets.ModelViewSet):
    queryset = WishlistItem.objects.all()
    serializer_class = WishlistItemSerializer
