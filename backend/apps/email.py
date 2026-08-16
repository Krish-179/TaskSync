"""core/emails.py — Transactional notification emails (bids, contracts, payments).

Synchronous, no queue (deliberate given the launch timeline). Every send
is wrapped so a slow/failed email never breaks the actual action (bid
placed, bid accepted, submission approved/uploaded) that triggered it —
worst case, the DB write succeeds and only the email silently fails,
logged to console.
"""

import logging
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)

FRONTEND_URL = getattr(settings, "FRONTEND_URL", "http://localhost:5173")
FROM_EMAIL = "TaskSync <noreply@yourdomain.com>"


def _wrapper(title, body_html):
    return f"""
    <div style="margin:0;padding:40px 20px;background:#f5f5f5;font-family:Arial,sans-serif;">
        <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">

            <div style="background:#14171A;padding:24px;text-align:center;">
                <h1 style="margin:0;color:#ffffff;font-size:24px;">
                    TaskSync
                </h1>
            </div>

            <div style="padding:40px 32px;color:#374151;">
                <h2 style="margin-top:0;color:#111827;">
                    {title}
                </h2>

                {body_html}

                <hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0;">

                <p style="margin:0;font-size:13px;color:#9ca3af;text-align:center;">
                    © 2026 TaskSync. All rights reserved.
                </p>
            </div>

        </div>
    </div>
    """


def _cta_button(url, label):
    return f"""
    <div style="margin:32px 0;text-align:center;">
        <a href="{url}" style="
            display:inline-block;
            padding:14px 32px;
            font-size:16px;
            font-weight:bold;
            background:#14171A;
            color:#ffffff;
            border-radius:10px;
            text-decoration:none;
        ">
            {label}
        </a>
    </div>
    """


def send_notification_email(to_email, subject, plain_message, html_message):
    if not to_email:
        logger.warning("send_notification_email: no recipient for %r", subject)
        return

    try:
        send_mail(
            subject=subject,
            message=plain_message,
            from_email=FROM_EMAIL,
            recipient_list=[to_email],
            html_message=html_message,
            fail_silently=False,
        )
    except Exception:
        logger.exception("Failed to send email %r to %s", subject, to_email)


def send_new_bid_email(job, bid):
    """Client — a freelancer placed a bid on their job."""
    freelancer_name = bid.freelancer.get_full_name() or bid.freelancer.email
    url = f"{FRONTEND_URL}/client/jobdetails/{job.id}"

    subject = f"New bid on '{job.title}'"

    plain = (
        f"Hi,\n\n{freelancer_name} placed a bid of ₹{bid.price:,.0f} on your job "
        f'"{job.title}".\n\nDelivery date: {bid.delivery_date}\n\nView it: {url}\n\n— TaskSync'
    )

    html = _wrapper(
        "New bid received",
        f"""
        <p style="font-size:16px;line-height:1.7;">Hi,</p>
        <p style="font-size:16px;line-height:1.7;">
            <strong>{freelancer_name}</strong> placed a bid on your job
            "<strong>{job.title}</strong>".
        </p>
        <div style="margin:24px 0;padding:20px;background:#FFF5EF;border-radius:10px;">
            <p style="margin:0 0 8px 0;font-size:18px;font-weight:bold;color:#B5754A;">
                ₹{bid.price:,.0f}
            </p>
            <p style="margin:0;font-size:14px;color:#6b7280;">
                Delivery by {bid.delivery_date}
            </p>
        </div>
        {_cta_button(url, "Review Bid")}
        """,
    )

    send_notification_email(job.client.email, subject, plain, html)


def send_bid_accepted_email(bid, contract):
    """Freelancer — their bid was accepted."""
    freelancer_name = bid.freelancer.get_full_name() or bid.freelancer.email
    url = f"{FRONTEND_URL}/freelancer/contractdetails/{contract.id}"

    subject = f"Your bid on '{bid.job.title}' was accepted!"

    plain = (
        f'Hi {freelancer_name},\n\nYour bid on "{bid.job.title}" was accepted for '
        f"₹{bid.price:,.0f}. You can start working now.\n\nView it: {url}\n\n— TaskSync"
    )

    html = _wrapper(
        "Your bid was accepted 🎉",
        f"""
        <p style="font-size:16px;line-height:1.7;">Hi {freelancer_name},</p>
        <p style="font-size:16px;line-height:1.7;">
            Your bid on "<strong>{bid.job.title}</strong>" was accepted for
            <strong>₹{bid.price:,.0f}</strong>. A contract has been created and
            you can start working right away.
        </p>
        {_cta_button(url, "Go to Contract")}
        """,
    )

    send_notification_email(bid.freelancer.email, subject, plain, html)


def send_submission_approved_email(contract):
    """Freelancer — their delivery was approved, payment released."""
    freelancer_name = contract.freelancer.get_full_name() or contract.freelancer.email
    url = f"{FRONTEND_URL}/freelancer/contractdetails/{contract.id}"

    subject = f"Payment released for '{contract.job.title}'"

    plain = (
        f'Hi {freelancer_name},\n\nYour delivery for "{contract.job.title}" was approved. '
        f"Payment of ₹{contract.agreed_price:,.0f} has been released and will be sent to you "
        f"manually via UPI shortly.\n\nView it: {url}\n\n— TaskSync"
    )

    html = _wrapper(
        "Payment released",
        f"""
        <p style="font-size:16px;line-height:1.7;">Hi {freelancer_name},</p>
        <p style="font-size:16px;line-height:1.7;">
            Your delivery for "<strong>{contract.job.title}</strong>" was approved
            and the contract is now complete.
        </p>
        <div style="margin:24px 0;padding:20px;background:#F0F5F1;border-radius:10px;">
            <p style="margin:0 0 8px 0;font-size:18px;font-weight:bold;color:#506E5A;">
                ₹{contract.agreed_price:,.0f} released
            </p>
            <p style="margin:0;font-size:14px;color:#6b7280;">
                Sent to you manually via UPI shortly
            </p>
        </div>
        {_cta_button(url, "View Contract")}
        """,
    )

    send_notification_email(contract.freelancer.email, subject, plain, html)


def send_new_submission_email(submission):
    """Client — the freelancer uploaded a new delivery."""
    contract = submission.contract
    client_name = contract.client.get_full_name() or contract.client.email
    freelancer_name = contract.freelancer.get_full_name() or contract.freelancer.email
    url = f"{FRONTEND_URL}/client/contractdetails/{contract.id}"

    subject = f"New delivery for '{contract.job.title}'"

    plain = (
        f"Hi {client_name},\n\n{freelancer_name} uploaded a new submission for "
        f'"{contract.job.title}".\n\nReview it: {url}\n\n— TaskSync'
    )

    html = _wrapper(
        "New delivery submitted",
        f"""
        <p style="font-size:16px;line-height:1.7;">Hi {client_name},</p>
        <p style="font-size:16px;line-height:1.7;">
            <strong>{freelancer_name}</strong> uploaded a new submission for
            "<strong>{contract.job.title}</strong>". Review it and approve to
            release payment.
        </p>
        {_cta_button(url, "Review Submission")}
        """,
    )

    send_notification_email(contract.client.email, subject, plain, html)
