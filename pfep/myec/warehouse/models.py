from django.db import models

class Warehouse(models.Model):
    name = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    capacity = models.ManyToManyField('ProductType', through='WarehouseCapacity')
    
    def __str__(self):
        return self.name

class ProductType(models.Model):
    name = models.CharField(max_length=255)
    max_quantity = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return self.name

class WarehouseCapacity(models.Model):
    warehouse = models.ForeignKey(Warehouse, on_delete=models.CASCADE)
    product_type = models.ForeignKey(ProductType, on_delete=models.CASCADE)
    max_quantity = models.PositiveIntegerField(default=0)
    actual_quantity = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return f"{self.warehouse.name} - {self.product_type.name}"
