from django.db import models

# Create your models here.

class Facts(models.Model):
    fact = models.CharField(max_length=255)