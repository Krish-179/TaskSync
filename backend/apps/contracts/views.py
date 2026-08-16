from django.shortcuts import get_object_or_404
from django.db.models import Q, Count
from django.db import transaction, models
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.exceptions import ValidationError, PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.jobs.models import Job
from apps.contracts.models import Submission, Contract, SubmissionFile
from apps.reviews.models import Review
from apps.contracts.serializers import (
    ContractDetailsSerializer,
    SubmissionSerializer,
    RequestRevisionSerializer,
)
from apps.reviews.serializers import GetReviewSerializer
from apps.users.models import FreelancerProfile
from apps.email import send_new_submission_email, send_submission_approved_email
from .pagination import FreelancerContractPagination, ClientContractPagination
from .serializers import (
    ClientContractSerializer,
    WorkSubmissionSerializer,
    FreelancerContractListSerializer,
    FreelancerContractDetailSerializer,
)
from core.storage import upload_attachment, delete_attachment
from apps.users.permissions import IsClient, IsOwner, IsFreelancer

from apps.payments.models import EscrowPayment

import logging

logger = logging.getLogger(__name__)

ALLOWED_SUBMISSION_EXTENSIONS = {
    "jpg",
    "jpeg",
    "png",
    "webp",
    "pdf",
    "zip",
    "rar",
    "doc",
    "docx",
    "mp4",
}


# TODO Phase 3: implement views for Contracts


class ClientContractsView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request):
        search = request.query_params.get("search", "").strip()
        status = request.query_params.get("status", "all")
        ordering = request.query_params.get("ordering", "newest")

        contracts = Contract.objects.filter(
            job__client=request.user,
        ).select_related(
            "job",
            "freelancer",
        )

        if search:
            contracts = contracts.filter(
                Q(job__title__icontains=search)
                | Q(freelancer__first_name__icontains=search)
                | Q(freelancer__last_name__icontains=search)
                | Q(freelancer__email__icontains=search)
            )

        counts = contracts.aggregate(
            all=Count("id"),
            active=Count("id", filter=Q(status="active")),
            review=Count("id", filter=Q(status="review")),
            completed=Count("id", filter=Q(status="completed")),
            disputed=Count("id", filter=Q(status="disputed")),
            cancelled=Count("id", filter=Q(status="cancelled")),
        )

        if status != "all":
            contracts = contracts.filter(status=status)

        ordering_map = {
            "newest": "-created_at",
            "oldest": "created_at",
            "highest_price": "-agreed_price",
            "lowest_price": "agreed_price",
        }

        contracts = contracts.order_by(ordering_map.get(ordering, "-created_at"))

        paginator = ClientContractPagination()
        page = paginator.paginate_queryset(contracts, request)

        serializer = ClientContractSerializer(page, many=True)

        response = paginator.get_paginated_response(serializer.data)
        response.data["counts"] = counts

        return response


class ClientContractDetailsView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request, contract_id):

        contract = get_object_or_404(
            Contract.objects.select_related(
                "job",
                "freelancer",
            ),
            id=contract_id,
            job__client=request.user,
        )

        submissions = (
            Submission.objects.filter(contract=contract)
            .prefetch_related("files")
            .order_by("-created_at")
        )

        latest_submission = submissions.first()

        my_review = None
        freelancer_review = None

        if contract.status == Contract.Status.COMPLETED:

            my_review = Review.objects.filter(
                contract=contract,
                given_by=request.user,
            ).first()

            freelancer_review = Review.objects.filter(
                contract=contract,
                given_by=contract.freelancer,
            ).first()

        return Response(
            {
                "contract": ContractDetailsSerializer(contract).data,
                "myReview": (
                    GetReviewSerializer(my_review).data if my_review else None
                ),
                "submissions": SubmissionSerializer(
                    submissions,
                    many=True,
                    context={"latest_submission": latest_submission},
                ).data,
                "freelancerReview": (
                    GetReviewSerializer(freelancer_review).data
                    if freelancer_review
                    else None
                ),
            }
        )


class CancelContractView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def post(self, request, contract_id):
        contract = get_object_or_404(
            Contract.objects.select_related("job"),
            id=contract_id,
            job__client=request.user,
        )

        if contract.status != Contract.Status.ACTIVE:
            raise ValidationError("Only active contracts can be cancelled.")

        if Submission.objects.filter(contract=contract).exists():
            raise ValidationError(
                "This contract cannot be cancelled because the freelancer has already submitted work."
            )

        contract.status = Contract.Status.CANCELLED
        contract.save(update_fields=["status"])

        contract.job.status = Job.Status.CANCELLED
        contract.job.save(update_fields=["status"])

        return Response(
            {"message": "Contract cancelled successfully."},
            status=status.HTTP_200_OK,
        )


class RequestRevisionView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def patch(self, request, contract_id):
        contract = get_object_or_404(
            Contract.objects.select_related("job"),
            id=contract_id,
            job__client=request.user,
        )

        if contract.status != Contract.Status.ACTIVE:
            raise ValidationError(
                "Revisions can only be requested for active contracts."
            )

        submission = (
            Submission.objects.filter(contract=contract).order_by("-created_at").first()
        )

        if not submission:
            raise ValidationError("There is no submission to review.")

        if submission.status != Submission.Status.SUBMITTED:
            raise ValidationError("Only submitted work can be sent back for revision.")

        serializer = RequestRevisionSerializer(
            submission,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)

        serializer.save(
            status=Submission.Status.REVISION_REQUESTED,
        )

        return Response(
            {"message": "Revision requested successfully."},
            status=status.HTTP_200_OK,
        )


class FreelancerContractListView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        freelancer = FreelancerProfile.objects.get(user=request.user)

        queryset = Contract.objects.filter(freelancer=freelancer.user).select_related(
            "job", "client"
        )

        search = request.query_params.get("search")
        status = request.query_params.get("status")
        sort = request.query_params.get("sort", "newest")

        if search:
            queryset = queryset.filter(
                Q(job__title__icontains=search)
                | Q(client__first_name__icontains=search)
                | Q(client__last_name__icontains=search)
            )

        if status:
            queryset = queryset.filter(status=status)

        if sort == "oldest":
            queryset = queryset.order_by("created_at")

        elif sort == "highest":
            queryset = queryset.order_by("-agreed_price")

        elif sort == "lowest":
            queryset = queryset.order_by("agreed_price")

        elif sort == "deadline":
            queryset = queryset.order_by("delivery_date")

        else:
            queryset = queryset.order_by("-created_at")

        paginator = FreelancerContractPagination()
        page = paginator.paginate_queryset(queryset, request)

        serializer = FreelancerContractListSerializer(page, many=True)

        return paginator.get_paginated_response(serializer.data)


class FreelancerContractDetailView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request, contract_id):
        contract = get_object_or_404(
            Contract.objects.select_related(
                "job",
                "client",
                "freelancer",
            ).prefetch_related(
                "submissions__files",
            ),
            id=contract_id,
            freelancer=request.user,
        )

        serializer = FreelancerContractDetailSerializer(contract)

        return Response(serializer.data)


class SubmissionsView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def post(self, request, contract_id):
        files = request.FILES.getlist("files")

        if not files:
            raise ValidationError({"detail": "At least one file is required."})

        contract = get_object_or_404(
            Contract,
            id=contract_id,
            freelancer=request.user,
        )

        # Phase 1: upload everything to storage first. If any file fails,
        # nothing has touched the database yet.
        uploaded = self._upload_all(files)

        # Phase 2: commit the DB side atomically. If this fails, roll back
        # the DB and clean up the phase-1 storage uploads.
        try:
            with transaction.atomic():
                Submission.objects.filter(
                    contract=contract,
                    is_latest=True,
                ).update(is_latest=False)

                submission = Submission.objects.create(
                    contract=contract,
                    note=request.data.get("message", ""),
                    is_latest=True,
                )

                for file, storage_path in uploaded:
                    SubmissionFile.objects.create(
                        submission=submission,
                        original_filename=file.name,
                        storage_path=storage_path,
                        file_size_bytes=file.size,
                        content_type=file.content_type,
                    )
        except Exception:
            self._cleanup_storage(uploaded)
            raise

        send_new_submission_email(submission)

        serializer = WorkSubmissionSerializer(submission)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def patch(self, request, submission_id):
        submission = get_object_or_404(
            Submission,
            id=submission_id,
            is_latest=True,
        )

        files = request.FILES.getlist("files")
        remove_ids = request.data.getlist("remove_files")

        if not files and not remove_ids:
            raise ValidationError(
                {"detail": "Provide at least one file to add or remove."}
            )

        # Validate remove_ids belong to this submission BEFORE touching
        # anything, so a bad id fails loud and early instead of partway
        # through.
        files_to_remove = (
            list(
                SubmissionFile.objects.filter(id__in=remove_ids, submission=submission)
            )
            if remove_ids
            else []
        )

        if remove_ids and len(files_to_remove) != len(set(remove_ids)):
            raise ValidationError(
                {
                    "detail": "One or more files to remove were not found on this submission."
                }
            )

        # Phase 1: upload new files to storage first.
        uploaded = self._upload_all(files) if files else []

        # Phase 2: commit all DB changes atomically. Storage deletion for
        # remove_files is deferred to AFTER this succeeds — deleting from
        # storage before the DB commit risks permanently losing files if
        # the transaction then fails.
        try:
            with transaction.atomic():
                new_note = request.data.get("message")
                if new_note is not None:
                    submission.note = new_note
                    submission.save(update_fields=["note"])

                for file, storage_path in uploaded:
                    SubmissionFile.objects.create(
                        submission=submission,
                        original_filename=file.name,
                        storage_path=storage_path,
                        file_size_bytes=file.size,
                        content_type=file.content_type,
                    )

                if files_to_remove:
                    SubmissionFile.objects.filter(
                        id__in=[f.id for f in files_to_remove]
                    ).delete()
        except Exception:
            self._cleanup_storage(uploaded)
            raise

        # Only delete from storage after the DB transaction has committed
        # successfully — these rows are already gone from the DB at this
        # point, so a failure here just leaves an orphaned file in storage
        # (logged, not fatal), never a dangling DB reference.
        for file in files_to_remove:
            try:
                delete_attachment(file.storage_path)
            except Exception:
                logger.exception(
                    "Failed to delete storage file %s for removed SubmissionFile %s",
                    file.storage_path,
                    file.id,
                )

        serializer = WorkSubmissionSerializer(submission)
        return Response(serializer.data)

    @staticmethod
    def _upload_all(files):
        """Uploads every file to storage. If any fails partway through,
        cleans up whatever already succeeded and re-raises."""
        uploaded = []
        try:
            for file in files:
                result = upload_attachment(
                    file=file,
                    folder="submission",
                    max_size_mb=20,
                    allowed_extensions=ALLOWED_SUBMISSION_EXTENSIONS,
                )
                uploaded.append((file, result["storage_path"]))
        except Exception:
            SubmissionsView._cleanup_storage(uploaded)
            raise
        return uploaded

    @staticmethod
    def _cleanup_storage(uploaded):
        """Best-effort delete of files that made it to storage before a
        later step failed. Failures here are logged, not raised — the
        original error is what the client needs to see."""
        for _, storage_path in uploaded:
            try:
                delete_attachment(storage_path)
            except Exception:
                logger.exception(
                    "Failed to clean up orphaned attachment %s", storage_path
                )


class AcceptSubmissionView(APIView):
    """
    POST /api/contracts/submissions/<uuid:submission_id>/accept/
    Client-only. Approves the freelancer's latest delivery, completes the
    contract, and instantly marks escrow RELEASED (V1 has no payment
    gateway — actual UPI payout to the freelancer happens manually,
    tracked via EscrowPayment.payout_note outside this endpoint).
    """

    permission_classes = [IsAuthenticated]

    def post(self, request, submission_id):
        with transaction.atomic():
            try:
                submission = (
                    Submission.objects.select_related(
                        "contract", "contract__job", "contract__freelancer"
                    )
                    .select_for_update()
                    .get(id=submission_id)
                )
            except Submission.DoesNotExist:
                raise ValidationError("Submission not found.")

            contract = Contract.objects.select_for_update().get(
                id=submission.contract_id
            )

            if contract.client_id != request.user.id:
                raise PermissionDenied(
                    "You can only accept submissions on your own contracts."
                )

            if not submission.is_latest:
                raise ValidationError(
                    "Only the latest submission on a contract can be accepted."
                )

            if submission.status != Submission.Status.SUBMITTED:
                raise ValidationError("This submission has already been reviewed.")

            if contract.status not in (
                Contract.Status.ACTIVE,
                Contract.Status.DELIVERED,
            ):
                raise ValidationError(
                    "This contract is not in a state that can be completed."
                )

            try:
                escrow = EscrowPayment.objects.select_for_update().get(
                    contract=contract
                )
            except EscrowPayment.DoesNotExist:
                raise ValidationError("No escrow record found for this contract.")

            if escrow.status != EscrowPayment.Status.HELD:
                raise ValidationError(
                    "Payment for this contract is not currently held in escrow."
                )

            now = timezone.now()

            submission.status = Submission.Status.APPROVED
            submission.save(update_fields=["status"])

            contract.status = Contract.Status.COMPLETED
            contract.completed_at = now
            contract.save(update_fields=["status", "completed_at"])

            escrow.status = EscrowPayment.Status.RELEASED
            escrow.released_at = now
            escrow.save(update_fields=["status", "released_at"])

            Job.objects.filter(id=contract.job_id).update(status=Job.Status.COMPLETED)

            FreelancerProfile.objects.filter(user_id=contract.freelancer_id).update(
                completed_jobs_count=models.F("completed_jobs_count") + 1
            )

        send_submission_approved_email(contract)

        return Response(
            {
                "contract_id": str(contract.id),
                "status": contract.status,
                "message": "Submission accepted, contract completed.",
            },
            status=200,
        )
