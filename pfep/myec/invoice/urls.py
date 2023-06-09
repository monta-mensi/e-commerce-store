from django.urls import path
from invoice.views import InvoiceListCreateView, InvoiceRetrieveUpdateDeleteView, InvoiceImageUploadView

urlpatterns = [
    path('invoices/', InvoiceListCreateView.as_view(), name='invoice-list-create'),
    path('invoices/<int:pk>/', InvoiceRetrieveUpdateDeleteView.as_view(), name='invoice-retrieve-update-delete'),
    path('invoices/upload-image/', InvoiceImageUploadView.as_view(), name='invoice-image-upload'),
]
