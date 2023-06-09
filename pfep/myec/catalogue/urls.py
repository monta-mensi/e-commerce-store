from django.urls import path
from .views import CatalogueListCreateAPIView, CatalogueRetrieveUpdateDestroyAPIView

urlpatterns = [
    path('catalogues/', CatalogueListCreateAPIView.as_view(), name='catalogue-list-create'),
    path('catalogues/<int:pk>/', CatalogueRetrieveUpdateDestroyAPIView.as_view(), name='catalogue-retrieve-update-destroy'),
]
