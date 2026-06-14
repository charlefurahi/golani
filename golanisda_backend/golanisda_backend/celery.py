import os
from celery import Celery

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'golanisda_backend.settings')
app = Celery('golanisda_backend')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()
