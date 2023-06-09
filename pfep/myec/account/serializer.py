from rest_framework import serializers
from .models import User, Client, Supplier

class RegisterClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = ('id', 'username', 'password', 'email', 'first_name', 'last_name', 'address')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        client = Client.objects.create_user(**validated_data)
        return client

class RegisterSupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = ('id', 'username', 'password', 'email', 'first_name', 'last_name', 'address')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        supplier = Supplier.objects.create_user(**validated_data)
        return supplier

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'address')

class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'address', 'is_client')

class SupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'address', 'is_supplier')
