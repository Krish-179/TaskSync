from rest_framework.pagination import PageNumberPagination


class FreelancerPaymentPagination(PageNumberPagination):
    page_size = 5

class ClientPaymentsPagination(PageNumberPagination):
    page_size = 5