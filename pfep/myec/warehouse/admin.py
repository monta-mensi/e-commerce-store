from django.contrib import admin
from warehouse.models import Warehouse, WarehouseCapacity, ProductType


admin.site.register(Warehouse)
admin.site.register(WarehouseCapacity)
admin.site.register( ProductType)
