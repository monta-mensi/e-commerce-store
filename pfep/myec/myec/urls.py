from django.urls import re_path as url
from django.contrib import admin
from django.urls import include, path
from django.conf import settings
from django.conf.urls.static import static

from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi


schema_view = get_schema_view(
    openapi.Info(
        title="Your API",
        default_version='v1',
        description="API documentation",
        terms_of_service="http://your-terms-of-service.com/",
        contact=openapi.Contact(email="contact@yourapi.com"),
        license=openapi.License(name="MIT License"),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)




urlpatterns = [
    url(r'^admin/', admin.site.urls),

    path('account/', include('account.urls')),
    path('products/', include('products.urls')),
    path('categories/', include('categories.urls')),
    path('invoice/', include('invoice.urls')),
    path('warehouse/', include('warehouse.urls')),
    path('catalogue/', include('catalogue.urls')),
    path('cart/', include('cart.urls')),
    path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    path('redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)