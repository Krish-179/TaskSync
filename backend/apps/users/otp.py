import random
from django.core.cache import cache
from django.core.mail import send_mail

OTP_EXPIRY = 300  # 5 minutes


def generate_otp():
    return str(random.randint(100000, 999999))


def resend_signup_otp(email):
    cached = cache.get(f"signup:{email}")

    if not cached:
        return False

    send_signup_otp(email, cached["data"])

    return True


def resend_password_reset_otp(email):
    if not cache.get(f"reset:{email}"):
        return False

    send_password_reset_otp(email)
    return True


def send_signup_otp(email, validated_data):
    otp = generate_otp()

    cache.set(
        f"signup:{email}",
        {
            "otp": otp,
            "data": validated_data,
        },
        timeout=OTP_EXPIRY,
    )

    send_mail(
        subject="Verify Your Email Address",
        message=f"Your verification code is {otp}",  # Fallback for non-HTML clients
        from_email="TaskSync <noreply@yourdomain.com>",
        recipient_list=[email],
        html_message=f"""
        <div style="margin:0;padding:40px 20px;background:#f5f5f5;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">

                <div style="background:#14171A;padding:24px;text-align:center;">
                    <h1 style="margin:0;color:#ffffff;font-size:24px;">
                        TaskSync
                    </h1>
                </div>

                <div style="padding:40px 32px;color:#374151;">
                    <h2 style="margin-top:0;color:#111827;">
                        Verify your email
                    </h2>

                    <p style="font-size:16px;line-height:1.7;">
                        Hi,
                    </p>

                    <p style="font-size:16px;line-height:1.7;">
                        Thank you for creating your TaskSync account.
                        Please use the verification code below to complete your registration.
                    </p>

                    <div style="margin:32px 0;text-align:center;">
                        <span style="
                            display:inline-block;
                            padding:16px 32px;
                            font-size:32px;
                            font-weight:bold;
                            letter-spacing:8px;
                            background:#FFF5EF;
                            color:#B5754A;
                            border-radius:10px;
                        ">
                            {otp}
                        </span>
                    </div>

                    <p style="font-size:15px;line-height:1.7;color:#6b7280;">
                        This verification code will expire in
                        <strong>5 minutes</strong>.
                    </p>

                    <p style="font-size:15px;line-height:1.7;color:#6b7280;">
                        If you didn't create a TaskSync account, you can safely ignore this email.
                    </p>

                    <hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0;">

                    <p style="margin:0;font-size:13px;color:#9ca3af;text-align:center;">
                        © 2026 TaskSync. All rights reserved.
                    </p>
                </div>

            </div>
        </div>
        """,
    )


def send_password_reset_otp(email):
    otp = generate_otp()

    cache.set(
        f"reset:{email}",
        {"otp": otp},
        timeout=OTP_EXPIRY,
    )

    send_mail(
        subject="Reset Your TaskSync Password",
        message=f"Your password reset code is {otp}",
        from_email="TaskSync <noreply@yourdomain.com>",
        recipient_list=[email],
        html_message=f"""
        <div style="margin:0;padding:40px 20px;background:#f5f5f5;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">

                <div style="background:#14171A;padding:24px;text-align:center;">
                    <h1 style="margin:0;color:#ffffff;font-size:24px;">
                        TaskSync
                    </h1>
                </div>

                <div style="padding:40px 32px;color:#374151;">
                    <h2 style="margin-top:0;color:#111827;">
                        Reset your password
                    </h2>

                    <p style="font-size:16px;line-height:1.7;">
                        Hi,
                    </p>

                    <p style="font-size:16px;line-height:1.7;">
                        We received a request to reset your TaskSync account password.
                        Use the verification code below to continue.
                    </p>

                    <div style="margin:32px 0;text-align:center;">
                        <span style="
                            display:inline-block;
                            padding:16px 32px;
                            font-size:32px;
                            font-weight:bold;
                            letter-spacing:8px;
                            background:#FFF5EF;
                            color:#B5754A;
                            border-radius:10px;
                        ">
                            {otp}
                        </span>
                    </div>

                    <p style="font-size:15px;line-height:1.7;color:#6b7280;">
                        This verification code will expire in
                        <strong>5 minutes</strong>.
                    </p>

                    <p style="font-size:15px;line-height:1.7;color:#6b7280;">
                        If you didn't request a password reset, you can safely ignore this email.
                        Your password will remain unchanged.
                    </p>

                    <hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0;">

                    <p style="margin:0;font-size:13px;color:#9ca3af;text-align:center;">
                        © 2026 TaskSync. All rights reserved.
                    </p>
                </div>

            </div>
        </div>
        """,
    )


def verify_password_reset_otp(email, otp):
    cached = cache.get(f"reset:{email}")

    if not cached:
        return False

    if cached["otp"] != otp:
        return False

    cache.delete(f"reset:{email}")

    cache.set(
        f"reset_verified:{email}",
        True,
        timeout=OTP_EXPIRY,
    )

    return True


def verify_signup_otp(email, otp):
    cached = cache.get(f"signup:{email}")

    if not cached:
        return None

    if cached["otp"] != otp:
        return None

    cache.delete(f"signup:{email}")

    return cached["data"]
