from rest_framework import generics
from .models import Catalogue
from .serializer import CatalogueSerializer

class CatalogueListCreateAPIView(generics.ListCreateAPIView):
    queryset = Catalogue.objects.all()
    serializer_class = CatalogueSerializer

class CatalogueRetrieveUpdateDestroyAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Catalogue.objects.all()
    serializer_class = CatalogueSerializer
