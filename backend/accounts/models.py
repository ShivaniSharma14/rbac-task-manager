from django.db import models
from django.contrib.auth.models import AbstractUser
from .managers import CustomUserManager

class User(AbstractUser):
    ROLE_CHOICES = (
        ("admin","Admin"),
        ("user","User")
    )
    username = None
    email = models.EmailField("email address", unique=True)
    role = models.CharField(max_length = 10, choices=ROLE_CHOICES, default="user")
    

    USERNAME_FIELD= "email"
    REQUIRED_FIELDS = []

    objects = CustomUserManager()
    
    def __str__(self):
        return self.email
