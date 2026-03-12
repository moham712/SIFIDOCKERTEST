from django.urls import path
from .views import (
    google_login, logout, register, Login, verify_email,
    update_profile, get_profile,
    forgot_password, verify_reset_otp, reset_password
)

urlpatterns = [
    path("register/", register, name="register"),
    path("login/", Login, name="login"),
    path("verify-email/<str:token>/", verify_email, name="verify_email"),
    path("update-profile/", update_profile, name="update_profile"),
    path("get-profile/", get_profile, name="get_profile"),
    path("google-login/", google_login, name="google_login"),
    path("forgot-password/", forgot_password, name="forgot_password"),
    path("verify-reset-otp/", verify_reset_otp, name="verify_reset_otp"),
    path("reset-password/", reset_password, name="reset_password"),
    path("logout/", logout, name="logout"),
]