import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import FreelancerSidebar from "../../components/freelancer/Sidebar";

import JobHero from "../../components/freelancer/JobHero";
import JobOverview from "../../components/freelancer/JobOverview";
import DescriptionCard from "../../components/freelancer/DescriptionCard";
import JobActionSection from "../../components/freelancer/JobActionSection";
import { useEffect, useState } from "react";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import { getFreelancerJobDetails } from "../../services/auth";
import PageLoader from "../../components/extras/PageLoader";

export default function JobDetails() {
  const { jobId } = useParams();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const { showToast } = useToast();
  const [jobUnavailable, setJobUnavailable] = useState(false);
  const fetchData = async () => {
    try {
      const response = await getFreelancerJobDetails(jobId);
      if (
        response.data.status === "cancelled" ||
        response.data.status === "in_progress"
      ) {
        setJobUnavailable(true);
      }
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
      <FreelancerSidebar active="jobs" />

      <main className="lg:ml-72">
        <div className="mx-auto max-w-6xl px-5 py-6 lg:px-8 lg:py-8">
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
            >
              {/* Back */}

              <Link
                to="/freelancer/jobs"
                className="
                inline-flex
                items-center
                gap-2
                text-sm
                font-medium
                text-[#6E7378]
                transition
                hover:text-[#14171A]
              "
              >
                <ArrowLeft size={18} />
                Back to Jobs
              </Link>

              {/* Hero */}

              <div className="mt-6">
                <JobHero
                  job={{
                    title: data?.title,
                    clientName: `${data?.client_first_name} ${data?.client_last_name} `,
                    createdAt: data?.created_at,
                    status: data?.status,
                  }}
                />
              </div>

              {/* Overview */}

              <div className="mt-8">
                <JobOverview
                  job={{
                    budgetMax: data?.budget_max,
                    budgetMin: data?.budget_min,
                    deadline: data?.deadline,
                    category: data?.category,
                    bidCount: data?.bid_count,
                  }}
                />
              </div>

              {/* Description */}

              <div className="mt-8">
                <DescriptionCard
                  title="Project Description"
                  subtitle="Review the project details before placing your bid."
                  description={data?.description}
                />
              </div>

              {/* Action */}

              <div className="mt-8">
                {jobUnavailable ? (
                  <div
                    className="
                      rounded-3xl
                      border
                      border-[#E9E5DD]
                      bg-white
                      p-8
                      text-center
                    "
                  >
                    <h2 className="text-xl font-semibold text-[#14171A]">
                      {data.status === "in_progress"
                        ? "Job In Progress"
                        : "Job Cancelled"}
                    </h2>

                    <p className="mt-3 text-[#8B877F]">
                      {data.status === "in_progress"
                        ? "This job has already been assigned to a freelancer and is no longer accepting bids."
                        : "This job has been cancelled by the client and is no longer available for bidding."}
                    </p>

                    <Link
                      to="/freelancer/jobs"
                      className="
                        mt-6
                        inline-flex
                        rounded-xl
                        bg-[#14171A]
                        px-6
                        py-3
                        font-medium
                        text-white
                        transition
                        hover:bg-[#25292D]
                      "
                    >
                      Back to Jobs
                    </Link>
                  </div>
                ) : (
                  <JobActionSection
                    job={{
                      id: data?.id,
                      budgetMax: data?.budget_max,
                      budgetMin: data?.budget_min,
                    }}
                    client={data?.client}
                    onBidPlace={() => {
                      fetchData();
                    }}
                  />
                )}
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
