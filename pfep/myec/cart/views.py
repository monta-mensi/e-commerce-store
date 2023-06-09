from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer
from products.models import Product  
from account.models import Client  
from rest_framework.permissions import IsAuthenticated



class CartViewSet(viewsets.ModelViewSet):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer

class CartItemViewSet(viewsets.ModelViewSet):
    queryset = CartItem.objects.all()
    serializer_class = CartItemSerializer

    def create(self, request, *args, **kwargs):
        client = request.user.client
        print(client)
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity', 1)
        if not all([client, product_id]):
            return Response({"error": "Both client and product_id must be provided."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Product does not exist."}, status=status.HTTP_400_BAD_REQUEST)
        print("fdxcgvybuhnij,koouiyuftdrxfcgvbhiolkjhsxfcvgbhnij")
        print(client)
        cart, created = Cart.objects.get_or_create(client=client)

        cart_item = CartItem.objects.create(cart=cart, product=product, quantity=quantity)

        return Response(self.get_serializer(cart_item).data, status=status.HTTP_201_CREATED)
