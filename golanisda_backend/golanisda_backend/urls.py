from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView

API = 'api/v1/'

urlpatterns = [
    path('admin/', admin.site.urls),

    # Auth
    path(f'{API}auth/', include('accounts.urls')),

    # Church content
    path(f'{API}sermons/', include('sermons.urls')),
    path(f'{API}events/', include('events.urls')),
    path(f'{API}announcements/', include('announcements.urls')),
    path(f'{API}gallery/', include('gallery.urls')),
    path(f'{API}donations/', include('donations.urls')),

    # Leadership
    path(f'{API}leadership/', include('leadership.urls')),

    # Contact + newsletter
    path(f'{API}contact/', include('contact.urls')),

    # OpenAPI
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
