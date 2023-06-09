from rest_framework import viewsets
from .models import Product
from .serializer import ProductSerializer
from rest_framework.permissions import IsAdminUser
from categories.models import Category

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

    def perform_create(self, serializer):
        categories = self.request.data.get('categories', [])
        product = serializer.save()
        for category_id in categories:
            category = Category.objects.get(pk=category_id)
            product.categories.add(category)

    def perform_update(self, serializer):
        categories = self.request.data.get('categories', [])
        product = serializer.save()
        product.categories.clear()
        for category_id in categories:
            category = Category.objects.get(pk=category_id)
            product.categories.add(category)
