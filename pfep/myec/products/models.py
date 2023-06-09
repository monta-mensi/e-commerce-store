from django.db import models
from categories.models import Category


class Product(models.Model):
    ref = models.CharField(max_length=50, null=True)
    photo = models.ImageField(upload_to='products/', null=True, blank=True)
    nom = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    delai = models.DateField()
    stock = models.IntegerField()
    prix_unitaire = models.FloatField()
    point = models.FloatField()
    remise = models.FloatField()
    categories = models.ManyToManyField(Category, related_name='products', blank=True)
    quantite= models.IntegerField(default=0)
    def __str__(self):
        return self.nom
