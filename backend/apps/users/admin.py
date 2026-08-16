from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import (
    User,
    ClientProfile,
    FreelancerProfile,
    PortfolioItem,
    CreditTransaction,
    CreditWallet,
)

admin.site.register(ClientProfile)
admin.site.register(FreelancerProfile)
admin.site.register(PortfolioItem)
admin.site.register(CreditTransaction)
admin.site.register(CreditWallet)

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ("email", "username", "role", "is_staff", "is_active", "date_joined")
    list_filter = ("role", "is_staff", "is_active")
    search_fields = ("email", "username")
    ordering = ("-date_joined",)

    fieldsets = (
        (None, {"fields": ("email", "username", "password")}),
        ("Role", {"fields": ("role", "avatar_url")}),
        ("Permissions", {
            "fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions"),
        }),
        ("Important dates", {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "username", "role", "password1", "password2"),
        }),
    )