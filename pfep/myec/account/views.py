from rest_framework import generics, permissions, mixins
from rest_framework.response import Response
from .serializer import ClientSerializer, SupplierSerializer, RegisterClientSerializer, RegisterSupplierSerializer
from .models import Client, Supplier

class IsAdminUserOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.method in permissions.SAFE_METHODS or request.user.is_superuser

class RegisterClientApi(generics.GenericAPIView):
    serializer_class = RegisterClientSerializer

    def post(self, request, *args,  **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        client = serializer.save()
        return Response({
            "client": ClientSerializer(client, context=self.get_serializer_context()).data,
            "message": "User Created Successfully. Now perform Login to get your token",
        })

class RegisterSupplierApi(generics.GenericAPIView):
    serializer_class = RegisterSupplierSerializer

    def post(self, request, *args,  **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        supplier = serializer.save()
        return Response({
            "supplier": SupplierSerializer(supplier, context=self.get_serializer_context()).data,
            "message": "User Created Successfully. Now perform Login to get your token",
        })


from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Add custom claims
        token["username"] = user.username
        token["email"] = user.email
        token["first_name"] = user.first_name
        token["last_name"] = user.last_name
        
        # Check if the user is a client or a supplier and add the corresponding data to the token
        if isinstance(user, Client):
            token["is_client"] = True
        elif isinstance(user, Supplier):
            token["is_supplier"] = True

        return token


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
