"""apps/users/models.py — User accounts, profiles, and credit wallet."""

import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser
from .managers import UserManager
from apps.chat.models import BaseAttachment


class User(AbstractUser):
    objects = UserManager()

    class Role(models.TextChoices):
        CLIENT = "client", "Client"
        FREELANCER = "freelancer", "Freelancer"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=12, choices=Role.choices, default=Role.CLIENT)
    avatar_url = models.URLField(blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    class Meta:
        db_table = "users"

    def __str__(self):
        return self.email


class FreelancerProfile(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="freelancer_profile"
    )
    bio = models.TextField(blank=True)
    skills = models.JSONField(default=list, blank=True)
    rating_avg = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    rating_count = models.PositiveIntegerField(default=0)
    completed_jobs_count = models.PositiveIntegerField(default=0)
    stripe_account_id = models.CharField(max_length=64, blank=True, null=True)
    stripe_onboarding_complete = models.BooleanField(default=False)

    class Meta:
        db_table = "freelancer_profiles"

    def __str__(self):
        return f"FreelancerProfile<{self.user.email}>"


class PortfolioItem(models.Model):
    """A single showcased project on a freelancer's profile."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    freelancer_profile = models.ForeignKey(
        FreelancerProfile, on_delete=models.CASCADE, related_name="portfolio_items"
    )
    title = models.CharField(max_length=140)
    description = models.TextField(blank=True)
    project_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "portfolio_items"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title


class PortfolioFile(BaseAttachment):
    """A screenshot/file showcasing a portfolio item (e.g. a design mockup, PDF case study)."""

    portfolio_item = models.ForeignKey(
        PortfolioItem, on_delete=models.CASCADE, related_name="files"
    )

    class Meta:
        db_table = "portfolio_files"


class ClientProfile(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="client_profile"
    )
    company_name = models.CharField(max_length=120, blank=True)
    rating_avg = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    rating_count = models.PositiveIntegerField(default=0)
    jobs_posted_count = models.PositiveIntegerField(default=0)
    stripe_customer_id = models.CharField(max_length=64, blank=True, null=True)

    class Meta:
        db_table = "client_profiles"

    def __str__(self):
        return f"ClientProfile<{self.user.email}>"


class CreditWallet(models.Model):
    """One per freelancer. A one-time signup bonus is granted, then credits are paid-only."""

    freelancer = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="credit_wallet"
    )
    balance = models.PositiveIntegerField(default=0)
    signup_bonus_granted = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "credit_wallets"

    def __str__(self):
        return f"Wallet<{self.freelancer.email}: {self.balance}>"


class CreditTransaction(models.Model):
    class Type(models.TextChoices):
        SIGNUP_BONUS = "signup_bonus", "Signup Bonus"
        PURCHASE = "purchase", "Purchase"
        BID_SPEND = "bid_spend", "Spent on Bid"
        REFUND = "refund", "Refund"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    wallet = models.ForeignKey(
        CreditWallet, on_delete=models.CASCADE, related_name="transactions"
    )
    type = models.CharField(max_length=20, choices=Type.choices)
    amount = models.IntegerField()  # positive = credit added, negative = spent
    related_bid = models.ForeignKey(
        "bids.Bid", null=True, blank=True, on_delete=models.SET_NULL
    )
    stripe_payment_intent_id = models.CharField(max_length=64, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "credit_transactions"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.type}({self.amount}) -> {self.wallet.freelancer.email}"
