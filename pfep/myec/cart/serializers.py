from rest_framework import serializers
from .models import Cart, CartItem
from products.serializer import ProductSerializer  
from account.serializer import  ClientSerializer 

class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    
    class Meta:
        model = CartItem
        fields = ['id', 'product', 'quantity']

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    client = ClientSerializer(read_only=True)

    class Meta:
        model = Cart
        fields = ['id', 'client', 'items']
