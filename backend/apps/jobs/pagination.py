from rest_framework.pagination import PageNumberPagination


class FreelancerJobPagination(PageNumberPagination):
    page_size = 5


class ClientJobPagination(PageNumberPagination):
    page_size = 5

class JobsPagination(PageNumberPagination):
    page_size = 5