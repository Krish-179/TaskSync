from rest_framework.pagination import PageNumberPagination


class CreditTransactionPagination(PageNumberPagination):
    page_size = 10
