from django.urls import path
from .views import WarehouseListCreateView, WarehouseRetrieveUpdateDestroyView

urlpatterns = [
    path('', WarehouseListCreateView.as_view(), name='warehouse-list-create'),
    path('/<int:pk>/', WarehouseRetrieveUpdateDestroyView.as_view(), name='warehouse-retrieve-update-destroy'),
]
