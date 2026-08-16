import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";

import ClientSidebar from "../../components/client/Sidebar";
import DashboardHeader from "../../components/client/DashboardHeader";
import JobSearch from "../../components/client/JobSearch";
import JobFilters from "../../components/client/JobFilters";
import JobCard from "../../components/client/JobCard";
import JobModal from "../../components/client/JobModal";
import PageLoader from "../../components/extras/PageLoader";
import { useToast } from "../../context/ToastContext";
import { getClientJobList } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import Pagination from "../../components/extras/Pagination";

export default function Jobs() {
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showPostJob, setShowPostJob] = useState(false);
  const { state } = useLocation();
  const [status, setStatus] = useState(state ? state.status : "all");
  const [jobsData, setJobsData] = useState([]);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  const fetchData = async () => {
    try {
      const { data } = await getClientJobList({
        page,
        search,
        status,
      });

      setJobsData(data.results);
      setCount(data.count);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  useEffect(() => {
    fetchData();
  }, [page, search, status]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="jobs" />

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
                title="My Jobs"
                description="Manage your posted jobs and review freelancer activity."
                actionText="Post New Job"
                onAction={() => setShowPostJob(true)}
              />

              {/* Search */}

              <div className="mt-8">
                <JobSearch
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Filters */}

              <div className="mt-5">
                <JobFilters value={status} onChange={setStatus} />
              </div>

              {/* Jobs */}

              <section className="mt-8 space-y-5">
                {jobsData.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[#E9E5DD] bg-white px-6 py-20 text-center">
                    <h2 className="text-xl font-semibold text-[#14171A]">
                      No jobs found
                    </h2>

                    <p className="mt-2 text-[#8B877F]">
                      Try changing your filters or create a new job.
                    </p>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={jobsData} // use your actual filter state here
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="mt-8 space-y-5"
                    >
                      {jobsData.map((job) => (
                        <Link
                          key={job.id}
                          to={`/client/jobdetails/${job.id}/`}
                          className="block"
                        >
                          <JobCard job={job} />
                        </Link>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                )}
              </section>
              <Pagination
                page={page}
                totalPages={Math.ceil(count / 5)}
                onPageChange={(newPage) => {
                  setPage(newPage);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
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
