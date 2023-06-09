from rest_framework import serializers
from .models import Catalogue
from products.serializer import ProductSerializer

class CatalogueSerializer(serializers.ModelSerializer):
    products = ProductSerializer(many=True)

    class Meta:
        model = Catalogue
        fields = '__all__'
