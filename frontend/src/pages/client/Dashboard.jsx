import ClientSidebar from "../../components/client/Sidebar";
import DashboardHeader from "../../components/client/DashboardHeader";
import StatCard from "../../components/client/StatCard";
import RecentJobs from "../../components/client/RecentJobs";
import RecentContracts from "../../components/client/RecentContracts";
import PageLoader from "../../components/extras/PageLoader";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { clientDashboard } from "../../services/auth";
import JobModal from "../../components/client/JobModal";
import { useToast } from "../../context/ToastContext";
import { BriefcaseBusiness, Clock3, FileCheck } from "lucide-react";
import getErrorMessage from "../../helper/getErrorMessage";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const [showPostJob, setShowPostJob] = useState(false);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const response = await clientDashboard();
      setDashboardData(response.data);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="dashboard" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
      >
        <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
          {loading ? (
            <PageLoader />
          ) : (
            <>
              <DashboardHeader
                title={`Welcome back, ${dashboardData.user.first_name} 👋`}
                description="Here's an overview of your jobs, bids and contracts."
                actionText="Post New Job"
                onAction={() => {
                  setShowPostJob(true);
                }}
              />

              {/* Stats */}

              <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                  title="Open Jobs"
                  value={dashboardData.stats.open_jobs}
                  icon={BriefcaseBusiness}
                  onClick={() => {
                    navigate("/client/jobs", { state: { status: "open" } });
                  }}
                />

                <StatCard
                  title="Pending Bids"
                  value={dashboardData.stats.pending_bids}
                  icon={Clock3}
                  onClick={() => {
                    navigate("/client/jobs", { state: { status: "open" } });
                  }}
                />

                <StatCard
                  title="Active Contracts"
                  value={dashboardData.stats.active_contracts}
                  icon={FileCheck}
                  onClick={() => {
                    navigate("/client/contracts", {
                      state: { filter: "active" },
                    });
                  }}
                />
              </section>

              {/* Dashboard Content */}

              <section className="mt-8 grid items-stretch gap-8 xl:grid-cols-3">
                <div className="xl:col-span-2">
                  <RecentJobs
                    jobs={dashboardData.recent_jobs}
                    onViewAll={() => {
                      navigate("/client/jobs");
                    }}
                    onJobClick={(job_id) => {
                      navigate(`/client/jobdetails/${job_id}/`);
                    }}
                  />
                </div>

                <div className="h-full">
                  <RecentContracts
                    contracts={dashboardData.recent_contracts}
                    onViewAll={() => {
                      navigate("/client/contracts");
                    }}
                    onContractClick={(contractId) => {
                      navigate(`/client/contractdetails/${contractId}/`);
                    }}
                  />
                </div>
              </section>
            </>
          )}
        </main>
      </motion.div>
      <JobModal
        open={showPostJob}
        onClose={() => setShowPostJob(false)}
        onSubmit={fetchData}
        mode="create"
      />
    </div>
  );
}
