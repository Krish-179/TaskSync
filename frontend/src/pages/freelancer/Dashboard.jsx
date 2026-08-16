import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useToast } from "../../context/ToastContext";
import { freelancerDashboard } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useNavigate } from "react-router-dom";
import FreelancerSidebar from "../../components/freelancer/Sidebar";
import Stats from "../../components/freelancer/Stats";
import RecommendedJobs from "../../components/freelancer/RecommendedJobs";
import RecentBids from "../../components/freelancer/RecentBids";
import ContractOverview from "../../components/freelancer/ContractOverview";
import PageLoader from "../../components/extras/PageLoader";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const fetchData = async () => {
    try {
      const response = await freelancerDashboard();
      setData(response.data);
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
      <FreelancerSidebar active="dashboard" />

      <main className="p-5 lg:ml-72 lg:p-8">
        {loading ? (
          <PageLoader />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="space-y-5 lg:space-y-6"
          >
            {/* Welcome */}

            <div className="mb-6">
              <h1 className="text-2xl font-bold text-[#14171A] lg:text-3xl">
                {`Welcome back, ${data.user.first_name} 👋`}
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#8B877F] lg:text-base">
                Discover new opportunities, track your bids, and manage your
                active contracts.
              </p>
            </div>

            {/* Stats */}

            <Stats stats={data?.data.stats} />

            {/* Main Grid */}

            <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
              <RecommendedJobs
                jobs={data?.data.recommended_jobs}
                onJobClick={(jobId) => {
                  navigate(`/freelancer/jobdetails/${jobId}`);
                }}
              />

              <div className="space-y-6">
                <RecentBids
                  bids={data?.data.recent_bids}
                  onBidClick={(jobId, contractId) => {
                    if (contractId)
                      navigate(`/freelancer/contractdetails/${contractId}`);
                    else navigate(`/freelancer/jobdetails/${jobId}`);
                  }}
                />

                <ContractOverview contracts={data?.data.contract_overview} />
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
