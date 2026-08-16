from django.urls import path
from .views import (
    AcceptBidView,
    RejectBidView,
    PlaceBidView,
    FreelancerBidListView,
    WithdrawBidView,
    FreelancerBidDetailView,
)

app_name = "bids"

urlpatterns = [
    path("reject/<uuid:bid_id>/", RejectBidView.as_view(), name="reject_bid"),
    path("place-bid/<uuid:job_id>/", PlaceBidView.as_view(), name="place_bid"),
    path("freelancer-bid-list/", FreelancerBidListView.as_view(), name="bid_list"),
    path("withdraw/", WithdrawBidView.as_view(), name="withdraw-bid"),
    path(
        "bid-details/<uuid:job_id>/",
        FreelancerBidDetailView.as_view(),
        name="bid-details",
    ),
    path("accept/<uuid:bid_id>/", AcceptBidView.as_view(), name="bid_accept"),
]
