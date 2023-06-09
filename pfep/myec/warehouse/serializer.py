from rest_framework import serializers
from .models import Warehouse, ProductType, WarehouseCapacity

class ProductTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductType
        fields = '__all__'

class WarehouseCapacitySerializer(serializers.ModelSerializer):
    product_type = ProductTypeSerializer()
    
    class Meta:
        model = WarehouseCapacity
        fields = ('id', 'product_type', 'max_quantity', 'actual_quantity')

class WarehouseSerializer(serializers.ModelSerializer):
    capacity = WarehouseCapacitySerializer(many=True, read_only=True)
    
    class Meta:
        model = Warehouse
        fields = ('id', 'name', 'location', 'capacity')
