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
    google_token = request.data.get("token")

    if not google_token:
        return Response({"message": "Token is required."}, status=400)

    try:
        # Verify the Google token
        idinfo = id_token.verify_oauth2_token(
            google_token,
            google_requests.Request(),
            "129899679789-vg350d43askhcgm1e7vanksbnqmu8nhi.apps.googleusercontent.com",  # paste your client id here
        )

        email = idinfo.get("email")
        username = idinfo.get("name")

        # Get or create user
        user, created = User.objects.get_or_create(
            email=email, defaults={"username": username}
        )

        # Get or create token
        token, _ = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Login successful",
                "token": token.key,
                "user": {"id": user.id, "username": user.username, "email": user.email},
            },
            status=200,
        )

    except ValueError:
        return Response({"message": "Invalid Google token."}, status=400)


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
    if (not username) or (not password) or (not email):
        return Response(
            {"message": "Username, password and email are required. FROM REG"}, status=200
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
    user = User.objects.create_user(username=username, password=password, email=email)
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
            "user": {"id": user.id, "username": user.username, "email": user.email},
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
    profile_picture = request.data.get("profile_picture")

    if username:
        user.username = username
    if email:
        user.email = email
    if biography:
        user.biography = biography
    if profile_picture:
        user.profile_picture = profile_picture

    user.save()
    return Response(
        {
            "message": "Profile updated successfully.",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "biography": user.biography,
                "profile_picture": user.profile_picture,
            },
        },
        status=200,
    )
