from django.urls import path
from .views import (
    AcceptSubmissionView,
    ClientContractsView,
    ClientContractDetailsView,
    CancelContractView,
    RequestRevisionView,
    FreelancerContractListView,
    FreelancerContractDetailView,
    SubmissionsView,
)

app_name = "contracts"

urlpatterns = [
    path("client-contracts/", ClientContractsView.as_view(), name="client_contracts"),
    path(
        "contract-detail/<uuid:contract_id>/",
        ClientContractDetailsView.as_view(),
        name="contract_details",
    ),
    path(
        "cancel-contract/<uuid:contract_id>/",
        CancelContractView.as_view(),
        name="cancel_contract",
    ),
    path(
        "request-revision/<uuid:contract_id>/",
        RequestRevisionView.as_view(),
        name="request-revision",
    ),
    path(
        "freelacer-contract-list/",
        FreelancerContractListView.as_view(),
        name="freelancer_contract_list",
    ),
    path(
        "freelacer-contract-details/<uuid:contract_id>/",
        FreelancerContractDetailView.as_view(),
        name="freelancer_contract_details",
    ),
    path(
        "submissions/<uuid:contract_id>/create",
        SubmissionsView.as_view(),
        name="submissions",
    ),
    path(
        "submissions/<uuid:submission_id>/update",
        SubmissionsView.as_view(),
        name="submissions",
    ),
    path(
        "submissions/<uuid:submission_id>/accept/",
        AcceptSubmissionView.as_view(),
        name="submission_accept",
    ),
]
