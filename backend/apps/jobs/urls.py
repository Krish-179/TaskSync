from django.urls import path
from .views import (
    CategoryView,
    FeaturedJobsView,
    JobView,
    ClientJobListView,
    ClientJobDetailsView,
    CancelJobView,
    FreelancerJobListView,
    FreelancerJobDetailView,
    JobListView,
)

app_name = "jobs"

urlpatterns = [
    path("categories/", CategoryView.as_view(), name="categories"),
    path("create-job/", JobView.as_view(), name="create_job"),
    path("update-job/<uuid:job_id>/", JobView.as_view(), name="update_job"),
    path("client-job-list/", ClientJobListView.as_view(), name="client_job_list"),
    path(
        "job-detail/<uuid:job_id>/", ClientJobDetailsView.as_view(), name="job_details"
    ),
    path("cancel-job/<uuid:job_id>/", CancelJobView.as_view(), name="cancel_job"),
    path(
        "freelancer-job-list/",
        FreelancerJobListView.as_view(),
        name="freelancer_job_list",
    ),
    path(
        "freelancer-job-detail/<uuid:job_id>/",
        FreelancerJobDetailView.as_view(),
        name="freelancer_job_details",
    ),
    path("featured/", FeaturedJobsView.as_view(), name="jobs_featured"),
    path("jobs-list/", JobListView.as_view(), name="job_list"),
]
