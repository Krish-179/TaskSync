from django.urls import path
from .views import ReviewView, TestimonialsView

app_name = "reviews"

urlpatterns = [
    path(
        "create-review/<uuid:contract_id>/", ReviewView.as_view(), name="create_review"
    ),
    path(
        "update-review/<uuid:contract_id>/", ReviewView.as_view(), name="update_review"
    ),
    path("testimonials/", TestimonialsView.as_view(), name="reviews_testimonials"),
]
