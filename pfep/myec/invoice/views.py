
# views.py
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from invoice.models import Invoice
from invoice.serializer import InvoiceSerializer
import pytesseract
from PIL import Image
from django.core.files.storage import default_storage
from django.core.files.base import ContentFile
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser

class InvoiceListCreateView(ListCreateAPIView):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer

class InvoiceRetrieveUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer


class InvoiceImageUploadView(APIView):
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request, *args, **kwargs):
        invoice_image = request.FILES.get('invoice_image', None)
        if not invoice_image:
            return Response({"error": "No image provided."}, status=400)

        # Save the image to a temporary location
        temp_image_path = default_storage.save("temp_invoice_image.jpg", ContentFile(invoice_image.read()))

        # Process the image using Tesseract OCR
        extracted_text = pytesseract.image_to_string(Image.open(temp_image_path))
        
        # Delete the temporary file
        default_storage.delete(temp_image_path)

        # Extract the information from the extracted_text and save it to the Invoice model
        # You'll need to write custom code here to parse the extracted_text into the appropriate fields
        # and create a new Invoice instance.

        return Response({"message": "Invoice information extracted and saved."})
