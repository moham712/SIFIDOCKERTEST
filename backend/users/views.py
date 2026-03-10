from django.shortcuts import render
from django.http import JsonResponse
from .models import User
import uuid
from .serializers import RegisterSerializer
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate


# use email
from django.core.mail import send_mail

from allauth.socialaccount.models import SocialAccount
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests


@api_view(["POST"])
@permission_classes([AllowAny])
def google_login(request):
    access_token = request.data.get("token")

    if not access_token:
        return Response({"message": "Token is required."}, status=400)

    try:
        import requests as req

        google_response = req.get(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            headers={"Authorization": f"Bearer {access_token}"},
        )

        if google_response.status_code != 200:
            return Response({"message": "Invalid Google token."}, status=400)

        idinfo = google_response.json()
        email = idinfo.get("email")
        username = idinfo.get("name", "").replace(" ", "_")

        if not email:
            return Response({"message": "Could not get email from Google."}, status=400)

        user, created = User.objects.get_or_create(
            email=email, defaults={"username": username, "is_verified": True}
        )

        token, _ = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Login successful",
                "token": token.key,
                "is_new": created,  # ← tells React if this is a new user
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "biography": user.biography if hasattr(user, "biography") else "",
                },
            },
            status=200,
        )

    except Exception as e:
        return Response({"message": f"Google login failed: {str(e)}"}, status=400)


@api_view(["POST"])
@permission_classes([AllowAny])
def Login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"message": "Username and password are required."}, status=200)

    user = authenticate(username=username, password=password)
    if user is None:
        return Response({"message": "Invalid username or password "}, status=200)

    if not user.is_verified:
        return Response(
            {"message": "Please verify your email before logging in."}, status=403
        )
    token, created = Token.objects.get_or_create(user=user)

    send_mail(
        "Login Alert",
        f"Hello {username}, you have successfully logged in to Heritage Community!",
        "admin@heritagecommunity.com",
        [user.email],
        fail_silently=False,
    )

    return Response(
        {
            "message": "Login successful",
            "token": token.key,
            "user": {"id": user.id, "username": user.username, "email": user.email},
        },
        status=200,
    )


# Create your views here.


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    username = request.data.get("username")
    password = request.data.get("password")
    email = request.data.get("email")
    profile_picture = request.FILES.get("profile_picture")  # ← use FILES not data
    if (not username) or (not password) or (not email):
        return Response(
            {"message": "Username, password and email are required. FROM REG"},
            status=200,
        )
    # Pass the data from frontend to the serializer
    serializer = RegisterSerializer(data=request.data)

    # Check if all data is valid
    if not serializer.is_valid():
        return Response(
            {
                "message": "Invalid data.",
                "errors": serializer.errors,  # shows exactly what's wrong
            },
            status=400,
        )

    # Extract validated data
    username = serializer.validated_data.get("username")
    email = serializer.validated_data.get("email")
    password = serializer.validated_data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"message": "User already exists!"}, status=400)
    user = User.objects.create_user(
        username=username,
        password=password,
        email=email,
        profile_picture=profile_picture,
    )
    token = Token.objects.create(user=user)
    token2 = str(uuid.uuid4())
    user.verification_token = token2
    user.save()
    verification_link = f"http://localhost:8000/verify-email/{token2}/"
    # Send the email
    send_mail(
        subject="Verify your email - Heritage Community",
        message=f"Hello {username},\n\nClick this link to verify your email:\n{verification_link}\n\nIf you did not register, ignore this email.",
        from_email="admin@heritagecommunity.com",
        recipient_list=[email],  # sends to the user's email
        fail_silently=False,  # if email fails, raise an error
    )

    return Response(
        {
            "message": "Registration successful",
            "token": token.key,
            "token2": token2,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "profile_picture": (
                    request.build_absolute_uri(user.profile_picture.url)
                    if user.profile_picture
                    else None
                ),
            },
        },
        status=200,
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def verify_email(request, token):
    try:
        user = User.objects.get(verification_token=token)

        user.is_verified = True
        user.verification_token = ""
        user.save()

        # Automatically create and return app token
        app_token, _ = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Email verified successfully! You are now logged in.",
                "token": app_token.key,  # frontend saves this and user is logged in
                "user": {"id": user.id, "username": user.username, "email": user.email},
            },
            status=200,
        )

    except User.DoesNotExist:
        return Response(
            {"message": "Invalid or expired verification link."}, status=400
        )


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_profile(request):
    user = request.user
    username = request.data.get("username")
    email = request.data.get("email")
    biography = request.data.get("biography")
    profile_picture = request.FILES.get("profile_picture")  # ← use FILES not data
    banner_picture = request.FILES.get("banner_picture")  # ← use FILES not data

    if username:
        user.username = username
    if email:
        user.email = email
    if biography:
        user.biography = biography
    if profile_picture:
        user.profile_picture = profile_picture
    if banner_picture:
        user.banner_picture = banner_picture

    user.save()

    return Response(
        {
            "message": "Profile updated successfully.",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "biography": user.biography,
                "profile_picture": (
                    request.build_absolute_uri(user.profile_picture.url)
                    if user.profile_picture
                    else None
                ),
                "banner_picture": (
                    request.build_absolute_uri(user.banner_picture.url)
                    if user.banner_picture
                    else None
                ),
            },
        },
        status=200,
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_profile(request):
    user = request.user
    return Response(
        {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "biography": user.biography,
            "profile_picture": (
                request.build_absolute_uri(user.profile_picture.url)
                if user.profile_picture
                else None
            ),
            "banner_picture": (
                request.build_absolute_uri(user.banner_picture.url)
                if user.banner_picture
                else None
            ),
        },
        status=200,
    )

import random

@api_view(["POST"])
@permission_classes([AllowAny])
def forgot_password(request):
    email = request.data.get("email")
    if not email:
        return Response({"message": "Email is required."}, status=400)

    try:
        user = User.objects.get(email=email)
        # Generate 6-digit OTP
        otp = str(random.randint(100000, 999999))
        user.password_reset_token = otp
        user.save()

        send_mail(
            subject="Password Reset Code - Heritage Community",
            message=f"Hello {user.username},\n\nYour password reset code is: {otp}\n\nThis code expires in 15 minutes.\n\nIf you did not request this, ignore this email.",
            from_email="noreply@heritagecommunity.com",
            recipient_list=[email],
            fail_silently=False,
        )
        return Response({"message": "Verification code sent to your email."}, status=200)
    except User.DoesNotExist:
        return Response({"message": "No account found with that email."}, status=400)


@api_view(["POST"])
@permission_classes([AllowAny])
def verify_reset_otp(request):
    email = request.data.get("email")
    otp = request.data.get("otp")

    if not email or not otp:
        return Response({"message": "Email and code are required."}, status=400)

    try:
        user = User.objects.get(email=email)
        if user.password_reset_token != otp:
            return Response({"message": "Invalid or expired code."}, status=400)
        return Response({"message": "Code verified successfully."}, status=200)
    except User.DoesNotExist:
        return Response({"message": "No account found with that email."}, status=400)


@api_view(["POST"])
@permission_classes([AllowAny])
def reset_password(request):
    email = request.data.get("email")
    otp = request.data.get("otp")
    new_password = request.data.get("new_password")

    if not email or not otp or not new_password:
        return Response({"message": "Email, code and new password are required."}, status=400)

    try:
        user = User.objects.get(email=email)
        if user.password_reset_token != otp:
            return Response({"message": "Invalid or expired code."}, status=400)
        user.set_password(new_password)
        user.password_reset_token = ""
        user.save()
        return Response({"message": "Password reset successful."}, status=200)
    except User.DoesNotExist:
        return Response({"message": "No account found with that email."}, status=400)