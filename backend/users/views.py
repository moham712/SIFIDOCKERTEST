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
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import EmailMultiAlternatives
from allauth.socialaccount.models import SocialAccount
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
import random
from datetime import datetime


# ─── Email Templates ─────────────────────────────────────────────────────────


def welcome_email_html(username):
    content = f"""
      <h1 style="margin:0 0 8px;font-size:26px;font-weight:bold;color:#2A2A2A;font-family:Georgia,serif;">
        Welcome to Folktie! 🎉
      </h1>
      <p style="margin:0 0 28px;font-size:14px;color:#2A2A2A;opacity:0.55;font-family:Georgia,serif;line-height:1.6;">
        Hello <strong>{username}</strong>, your account has been successfully created via Google. You're now part of the Folktie heritage community!
      </p>

      <!-- Info box -->
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td style="background-color:#FAF8F3;border:1px solid #E6D3A3;border-radius:12px;padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-bottom:10px;">
                  <span style="font-size:13px;color:#2A2A2A;font-family:Georgia,serif;">
                    &#127919;&nbsp; <strong>Explore</strong> Algeria's rich architectural heritage
                  </span>
                </td>
              </tr>
              <tr>
                <td style="border-top:1px solid #E6D3A3;padding:10px 0;">
                  <span style="font-size:13px;color:#2A2A2A;font-family:Georgia,serif;">
                    &#128247;&nbsp; <strong>Contribute</strong> by documenting monuments and sites
                  </span>
                </td>
              </tr>
              <tr>
                <td style="border-top:1px solid #E6D3A3;padding-top:10px;">
                  <span style="font-size:13px;color:#2A2A2A;font-family:Georgia,serif;">
                    &#128101;&nbsp; <strong>Connect</strong> with experts and heritage enthusiasts
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- CTA Button -->
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center">
            <a href="http://localhost:5173/home"
               style="display:inline-block;background-color:#B86A3C;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:bold;font-family:Georgia,serif;padding:14px 40px;border-radius:12px;letter-spacing:0.3px;">
              Start Exploring
            </a>
          </td>
        </tr>
      </table>
    """
    return base_email_template(
        content, "You're receiving this because you joined Folktie via Google."
    )


def base_email_template(content, footer_text=""):
    return f"""
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Folktie</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F3;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAF8F3;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

          <!-- Logo Header -->
          <tr>
            <td align="center" style="padding-bottom:28px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#B86A3C;width:44px;height:44px;border-radius:12px;text-align:center;vertical-align:middle;">
                    <span style="color:white;font-size:22px;font-weight:bold;font-family:Georgia,serif;">F</span>
                  </td>
                  <td style="padding-left:10px;vertical-align:middle;">
                    <span style="font-size:22px;font-weight:bold;color:#2A2A2A;font-family:Georgia,serif;letter-spacing:-0.5px;">folktie</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background-color:#FFFFFF;border-radius:20px;border:1px solid #E6D3A3;padding:48px 44px;box-shadow:0 8px 32px rgba(42,42,42,0.07);">

              <!-- Top decorative bar -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td style="height:4px;background:linear-gradient(90deg,#B86A3C,#E6D3A3);border-radius:4px;"></td>
                </tr>
              </table>

              {content}

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:28px;">
              <p style="margin:0;font-size:12px;color:#2A2A2A;opacity:0.4;font-family:Georgia,serif;">
                {footer_text}
              </p>
              <p style="margin:6px 0 0;font-size:11px;color:#2A2A2A;opacity:0.3;font-family:Georgia,serif;">
                &copy; {datetime.now().year} Folktie &mdash; Preserving Algeria's Heritage
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""


def verification_email_html(username, verification_link):
    content = f"""
      <h1 style="margin:0 0 8px;font-size:26px;font-weight:bold;color:#2A2A2A;font-family:Georgia,serif;">
        Verify your email
      </h1>
      <p style="margin:0 0 28px;font-size:14px;color:#2A2A2A;opacity:0.55;font-family:Georgia,serif;line-height:1.6;">
        Hello <strong>{username}</strong>, welcome to Folktie! Please verify your email address to activate your account.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td style="background-color:#FAF8F3;border:1px solid #E6D3A3;border-radius:12px;padding:16px 20px;">
            <p style="margin:0;font-size:13px;color:#2A2A2A;opacity:0.6;font-family:Georgia,serif;">
              &#9888;&nbsp; This link expires in <strong>24 hours</strong>. If you did not register, you can safely ignore this email.
            </p>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center">
            <a href="{verification_link}"
               style="display:inline-block;background-color:#B86A3C;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:bold;font-family:Georgia,serif;padding:14px 40px;border-radius:12px;letter-spacing:0.3px;">
              Verify My Email
            </a>
          </td>
        </tr>
      </table>

      <p style="margin:0;font-size:12px;color:#2A2A2A;opacity:0.4;font-family:Georgia,serif;text-align:center;line-height:1.6;">
        Or copy this link into your browser:<br/>
        <span style="color:#B86A3C;word-break:break-all;">{verification_link}</span>
      </p>
    """
    return base_email_template(
        content, "You're receiving this because you registered on Folktie."
    )


def login_alert_email_html(username, email):
    now = datetime.now().strftime("%B %d, %Y at %I:%M %p UTC")
    content = f"""
      <h1 style="margin:0 0 8px;font-size:26px;font-weight:bold;color:#2A2A2A;font-family:Georgia,serif;">
        New login detected
      </h1>
      <p style="margin:0 0 28px;font-size:14px;color:#2A2A2A;opacity:0.55;font-family:Georgia,serif;line-height:1.6;">
        Hello <strong>{username}</strong>, we noticed a new login to your Folktie account.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td style="background-color:#FAF8F3;border:1px solid #E6D3A3;border-radius:12px;padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-bottom:10px;">
                  <span style="font-size:12px;color:#2A2A2A;opacity:0.4;font-family:Georgia,serif;text-transform:uppercase;letter-spacing:0.8px;">Account</span><br/>
                  <span style="font-size:14px;color:#2A2A2A;font-family:Georgia,serif;font-weight:bold;">{email}</span>
                </td>
              </tr>
              <tr>
                <td style="border-top:1px solid #E6D3A3;padding-top:10px;">
                  <span style="font-size:12px;color:#2A2A2A;opacity:0.4;font-family:Georgia,serif;text-transform:uppercase;letter-spacing:0.8px;">Time</span><br/>
                  <span style="font-size:14px;color:#2A2A2A;font-family:Georgia,serif;font-weight:bold;">{now}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="background-color:#FFF8F5;border:1px solid #F5C9A8;border-radius:12px;padding:16px 20px;">
            <p style="margin:0;font-size:13px;color:#B86A3C;font-family:Georgia,serif;">
              &#128274;&nbsp; If this wasn't you, please reset your password immediately.
            </p>
          </td>
        </tr>
      </table>
    """
    return base_email_template(
        content,
        "You're receiving this because a login was made to your Folktie account.",
    )


def password_reset_email_html(username, otp):
    content = f"""
      <h1 style="margin:0 0 8px;font-size:26px;font-weight:bold;color:#2A2A2A;font-family:Georgia,serif;">
        Reset your password
      </h1>
      <p style="margin:0 0 28px;font-size:14px;color:#2A2A2A;opacity:0.55;font-family:Georgia,serif;line-height:1.6;">
        Hello <strong>{username}</strong>, use the code below to reset your Folktie password.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center" style="background-color:#FAF8F3;border:2px dashed #E6D3A3;border-radius:16px;padding:32px 20px;">
            <p style="margin:0 0 8px;font-size:12px;color:#2A2A2A;opacity:0.4;font-family:Georgia,serif;text-transform:uppercase;letter-spacing:1px;">
              Your verification code
            </p>
            <p style="margin:0;font-size:42px;font-weight:bold;color:#B86A3C;font-family:Georgia,serif;letter-spacing:10px;">
              {otp}
            </p>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="background-color:#FFF8F5;border:1px solid #F5C9A8;border-radius:12px;padding:16px 20px;">
            <p style="margin:0;font-size:13px;color:#B86A3C;font-family:Georgia,serif;">
              &#9203;&nbsp; This code expires in <strong>15 minutes</strong>. Do not share it with anyone.
            </p>
          </td>
        </tr>
      </table>
    """
    return base_email_template(
        content,
        "You're receiving this because a password reset was requested on Folktie.",
    )


# ─── Helper ───────────────────────────────────────────────────────────────────

from django.core.mail import get_connection


def send_html_email(subject, html_content, from_email, recipient_list):
    plain_text = "Please view this email in an HTML-compatible email client."
    try:
        connection = get_connection(
            host='smtp.gmail.com',
            port=587,
            username='sifimmohamed@gmail.com',
            password='sydq xzkq elsi xdxo',
            use_tls=True,
            timeout=10,
        )
        msg = EmailMultiAlternatives(
            subject, plain_text, from_email, recipient_list,
            connection=connection
        )
        msg.attach_alternative(html_content, "text/html")
        msg.send(fail_silently=True)
    except Exception:
        # ← silently skip if network blocks SMTP
        pass

# ─── Views ────────────────────────────────────────────────────────────────────


@csrf_exempt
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

        if created:
            # ← New user — send welcome email
            send_html_email(
                subject="Welcome to Folktie!",
                html_content=welcome_email_html(user.username),
                from_email="noreply@folktie.com",
                recipient_list=[email],
            )
        else:
            # ← Existing user — send login alert email
            send_html_email(
                subject="New Login to Your Folktie Account",
                html_content=login_alert_email_html(user.username, user.email),
                from_email="noreply@folktie.com",
                recipient_list=[email],
            )

        return Response(
            {
                "message": "Login successful",
                "token": token.key,
                "is_new": created,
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
        return Response({"message": "Username and password are required."}, status=400)

    if "@" in username:
        try:
            user_obj = User.objects.filter(email=username).first()
            if not user_obj:
                return Response({"message": "Invalid email or password."}, status=400)
            username = user_obj.username
        except Exception:
            return Response({"message": "Invalid email or password."}, status=400)

    user = authenticate(username=username, password=password)
    if user is None:
        return Response({"message": "Invalid username or password."}, status=400)

    if not user.is_verified:
        return Response(
            {"message": "Please verify your email before logging in."}, status=403
        )

    token, created = Token.objects.get_or_create(user=user)

    send_html_email(
        subject="New Login to Your Folktie Account",
        html_content=login_alert_email_html(user.username, user.email),
        from_email="noreply@folktie.com",
        recipient_list=[user.email],
    )

    return Response(
        {
            "message": "Login successful",
            "token": token.key,
            "user": {"id": user.id, "username": user.username, "email": user.email},
        },
        status=200,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    username = request.data.get("username")
    password = request.data.get("password")
    email = request.data.get("email")
    profile_picture = request.FILES.get("profile_picture")

    if (not username) or (not password) or (not email):
        return Response(
            {"message": "Username, password and email are required."}, status=400
        )

    serializer = RegisterSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(
            {"message": "Invalid data.", "errors": serializer.errors}, status=400
        )

    username = serializer.validated_data.get("username")
    email = serializer.validated_data.get("email")
    password = serializer.validated_data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"message": "Username already taken."}, status=400)

    if User.objects.filter(email=email).exists():
        return Response(
            {"message": "An account with this email already exists."}, status=400
        )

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

    verification_link = f"http://localhost:5173/verify-email/{token2}/"

    send_html_email(
        subject="Verify your email - Folktie",
        html_content=verification_email_html(username, verification_link),
        from_email="noreply@folktie.com",
        recipient_list=[email],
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
        app_token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                "message": "Email verified successfully! You are now logged in.",
                "token": app_token.key,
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
    specialite = request.data.get("specialite")  # ← add this
    profile_picture = request.FILES.get("profile_picture")
    banner_picture = request.FILES.get("banner_picture")

    if username:
        user.username = username
    if email:
        user.email = email
    if biography:
        user.biography = biography
    if specialite:                        # ← add this
        user.specialite = specialite      # ← add this
    if profile_picture:
        user.profile_picture = profile_picture
    if banner_picture:
        user.banner_picture = banner_picture

    user.save()

    return Response({
        "message": "Profile updated successfully.",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "biography": user.biography,
            "specialite": user.specialite,  # ← add this
            "profile_picture": (
                request.build_absolute_uri(user.profile_picture.url)
                if user.profile_picture else None
            ),
            "banner_picture": (
                request.build_absolute_uri(user.banner_picture.url)
                if user.banner_picture else None
            ),
        },
    }, status=200)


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


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        request.user.auth_token.delete()
        return Response({"message": "Logged out successfully."}, status=200)
    except Exception:
        return Response({"message": "Logout failed."}, status=400)


@api_view(["POST"])
@permission_classes([AllowAny])
def forgot_password(request):
    email = request.data.get("email")
    if not email:
        return Response({"message": "Email is required."}, status=400)
    try:
        user = User.objects.get(email=email)
        otp = str(random.randint(100000, 999999))
        user.password_reset_token = otp
        user.save()
        send_html_email(
            subject="Your Password Reset Code - Folktie",
            html_content=password_reset_email_html(user.username, otp),
            from_email="noreply@folktie.com",
            recipient_list=[email],
        )
        return Response(
            {"message": "Verification code sent to your email."}, status=200
        )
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
        return Response(
            {"message": "Email, code and new password are required."}, status=400
        )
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
