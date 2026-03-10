from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    # Extra fields for your project
    is_verified = models.BooleanField(
        default=False
    )  # this is used to know if the email exist or not
    verification_token = models.CharField(max_length=100, blank=True) 
    expertise_type = models.CharField(max_length=100, blank=True, null=True)
    biography = models.CharField(max_length=130, blank=True, null=True)
    password_reset_token = models.CharField(max_length=100, blank=True)
    # ← Changed from CharField to ImageField
    profile_picture = models.ImageField(
        upload_to='profile_pictures/',
        blank=True,
        null=True
    )
    banner_picture = models.ImageField(
        upload_to='banner_pictures/',
        blank=True,
        null=True
    )
    specialite = models.CharField(max_length=100, blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:

        ordering = ["-created_at"]

    def __str__(self):
        return self.username
