from rest_framework import serializers
from products.models import Product
from invoice.models import Invoice

class InvoiceSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())

    class Meta:
        model = Invoice
        fields = ['id', 'product', 'quantity', 'prix_unitaire', 'total', 'remise', 'delivery_cost', 'total_amount']
