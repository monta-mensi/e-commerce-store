from django.urls import path
from rest_framework_simplejwt import views as jwt_views
from .views import RegisterClientApi, RegisterSupplierApi, CustomTokenObtainPairView

urlpatterns = [
    path('login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', jwt_views.TokenRefreshView.as_view(), name='token_refresh'),
    path('register/', RegisterClientApi.as_view(), name='register_client'),
    path('register/supplier/', RegisterSupplierApi.as_view(), name='register_supplier'),
]
