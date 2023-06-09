from django.db import models
from account.models import  Client
from products.models import Product

class Cart(models.Model):
    client = models.ForeignKey(Client, on_delete=models.CASCADE)

class CartItem(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    cart = models.ForeignKey(Cart, related_name='items', on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
