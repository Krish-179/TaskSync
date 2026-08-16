from rest_framework.pagination import PageNumberPagination


class FreelancerBidPagination(PageNumberPagination):
    page_size = 5
