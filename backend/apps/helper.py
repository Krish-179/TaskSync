from .jobs.models import Job
from .contracts.models import Contract
from .users.serializers import (
    UserSerializer,
    ClientJobSerializer,
    ClientDashboardContractSerializer,
)
from .bids.models import Bid


def get_client_dashboard(user):

    jobs = Job.objects.filter(client=user)

    contracts = Contract.objects.filter(client=user)

    return {
        "user": UserSerializer(user).data,
        "stats": {
            "open_jobs": jobs.filter(status="open").count(),
            "pending_bids": Bid.objects.filter(
                job__client=user,
                status="pending",
            ).count(),
            "active_contracts": contracts.filter(status="active").count(),
        },
        "recent_jobs": ClientJobSerializer(
            jobs.order_by("-created_at")[:5],
            many=True,
        ).data[0:3],
        "recent_contracts": ClientDashboardContractSerializer(
            contracts.order_by("-created_at")[:5],
            many=True,
        ).data[0:2],
    }
