from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    categories = serializers.StringRelatedField(many=True)

    class Meta:
        model = Product
        fields = ['id','ref', 'nom','description', 'photo', 'delai', 'stock', 'prix_unitaire', 'point', 'remise', 'categories']
