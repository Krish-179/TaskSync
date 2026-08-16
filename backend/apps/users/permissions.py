from rest_framework.permissions import BasePermission

from .models import User


class IsClient(BasePermission):
    """
    Allows access only to authenticated users with role == "client".
    Use on endpoints only clients should hit, e.g. posting a job,
    accepting a bid.
    """

    message = "This action is only available to client accounts."

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.CLIENT
        )


class IsFreelancer(BasePermission):
    """
    Allows access only to authenticated users with role == "freelancer".
    Use on endpoints only freelancers should hit, e.g. placing a bid,
    buying credits.
    """

    message = "This action is only available to freelancer accounts."

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.FREELANCER
        )


class IsOwner(BasePermission):
    """
    Object-level permission: only the object's owner can access/modify it.
    Generic on purpose — works for any model instance that has a field
    pointing back to a User, as long as the view sets `owner_field`
    (defaults to "user"). E.g. a profile view might set
    `owner_field = "user"`, a job view might set `owner_field = "client"`.

    Must be combined with IsAuthenticated (or another permission that
    already checks login) since this only runs has_object_permission,
    which DRF calls after has_permission.
    """

    message = "You do not have permission to access this resource."

    def has_object_permission(self, request, view, obj):
        owner_field = getattr(view, "owner_field", "user")
        owner = getattr(obj, owner_field, None)
        return owner == request.user
