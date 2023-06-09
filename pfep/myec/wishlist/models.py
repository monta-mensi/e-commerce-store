from django.db import models
from account.models import Client

class Wishlist(models.Model):
    client = models.ForeignKey(Client, on_delete=models.CASCADE)

    def __str__(self):
        return self.client.username


class WishlistItem(models.Model):
    product = models.ForeignKey('products.Product', on_delete=models.CASCADE)
    wishlist = models.ForeignKey(Wishlist, related_name='items', on_delete=models.CASCADE)

    def __str__(self):
        return self.product.name
