from rest_framework.pagination import PageNumberPagination


class FreelancerContractPagination(PageNumberPagination):
    page_size = 5


class ClientContractPagination(PageNumberPagination):
    page_size = 5
