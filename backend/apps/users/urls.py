from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    CompletePayoutSetupView,
    EmailTokenObtainPairView,
    PlatformStatsView,
    PurchaseCreditsView,
    RegisterView,
    ClientProfileView,
    ClientProfileUpdateView,
    ClientDeleteAccountView,
    VerifyOTPView,
    ResendOTPView,
    ResetPasswordView,
    ForgotPasswordView,
    VerifyResetOTPView,
    ResendResetOTPView,
    ClientDashboardView,
    SidebarView,
    ChangePasswordView,
    FreelancerDashboardView,
    FreelancerCreditsView,
    FreelancerCreditHistoryView,
    FreelancerProfileView,
    FreelancerPortfolioView,
    AvatarView,
)

app_name = "users"

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("verify-email/", VerifyOTPView.as_view(), name="verify_email"),
    path("login/", EmailTokenObtainPairView.as_view(), name="login"),
    path("refresh/", TokenRefreshView.as_view(), name="refresh"),
    path("client-profile/", ClientProfileView.as_view(), name="client_profile"),
    path("resend-otp/", ResendOTPView.as_view(), name="resend_otp"),
    path("forgot-password/", ForgotPasswordView.as_view(), name="forgot_password"),
    path("reset-password/", ResetPasswordView.as_view(), name="reset_password"),
    path("verify-reset-otp/", VerifyResetOTPView.as_view(), name="verify_reset_otp"),
    path("resend-reset-otp/", ResendResetOTPView.as_view(), name="resend_reset_otp"),
    path(
        "client-profile/patch/",
        ClientProfileUpdateView.as_view(),
        name="client_profile_patch",
    ),
    path(
        "client-profile/delete/",
        ClientDeleteAccountView.as_view(),
        name="client_profile_delete",
    ),
    path("client/dashboard/", ClientDashboardView.as_view(), name="client_dashboard"),
    path("get-user/", SidebarView.as_view(), name="get_user"),
    path("update-password/", ChangePasswordView.as_view(), name="update_password"),
    path(
        "freelancer/dashboard/",
        FreelancerDashboardView.as_view(),
        name="freelancer_dashboard",
    ),
    path("bid-credit/", FreelancerCreditsView.as_view(), name="bid_credit"),
    path(
        "credit-history/", FreelancerCreditHistoryView.as_view(), name="credit_history"
    ),
    path(
        "freelancer-profile/",
        FreelancerProfileView.as_view(),
        name="freelancer_profile",
    ),
    path(
        "freelancer-portfolio/",
        FreelancerPortfolioView.as_view(),
        name="create_portfolio",
    ),
    path(
        "freelancer-portfolio/<uuid:portfolio_id>/",
        FreelancerPortfolioView.as_view(),
        name="update_portfolio",
    ),
    path("update-avatar/", AvatarView.as_view(), name="update_avatar"),
    path("stats/", PlatformStatsView.as_view(), name="public-stats"),
    path(
        "freelancer-profile/complete-payout-setup/",
        CompletePayoutSetupView.as_view(),
        name="complete-payout-setup",
    ),
    path("credits/purchase/", PurchaseCreditsView.as_view(), name="purchase-credits"),
]
