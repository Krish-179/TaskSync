from django.urls import path
from .views import ClientPaymentsView, FreelancerPaymentsView

app_name = "payments"

urlpatterns = [
    path("client-payment/", ClientPaymentsView.as_view(), name="client_view"),
    path(
        "freelancer-payment/",
        FreelancerPaymentsView.as_view(),
        name="freelancer_payment",
    ),
]
