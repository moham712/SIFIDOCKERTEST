from django.urls import path
from .views import register, Login, verify_email, update_profile

urlpatterns = [
    path("register/", register, name="register"),
    path("login/", Login, name="login"),
    path("verify-email/<str:token>/", verify_email, name="verify_email"),
    path("update-profile/", update_profile, name="update_profile"),
]
