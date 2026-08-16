import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FreelancerSidebar from "../../components/freelancer/Sidebar";
import { getFreelancerJobList } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";

import JobSearchBar from "../../components/freelancer/JobSearchBar";
import JobFilters from "../../components/freelancer/JobFilters";
import JobCard from "../../components/freelancer/JobCard";
import { Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import Pagination from "../../components/extras/Pagination";
import PageLoader from "../../components/extras/PageLoader";

export default function BrowseJobs() {
  const [jobs, setJobs] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");
  const [sort, setSort] = useState("newest");
  const { showToast } = useToast();

  const fetchJobs = async () => {
    try {
      const { data } = await getFreelancerJobList({
        page,
        search,
        category,
        budget,
        sort,
      });
      setJobs(data.results);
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
  }, [category, budget, sort, search]);

  useEffect(() => {
    fetchJobs();
  }, [page, category, budget, sort, search]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="jobs" />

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
            className="space-y-6"
          >
            {/* Header */}

            <div>
              <h1 className="text-3xl font-bold text-[#14171A]">Browse Jobs</h1>

              <p className="mt-2 text-[#8B877F]">
                Find projects that match your skills and submit proposals.
              </p>
            </div>

            {/* Search */}

            <JobSearchBar value={search} onChange={setSearch} />

            {/* Filters */}

            <JobFilters
              category={category}
              budget={budget}
              sort={sort}
              onCategoryChange={setCategory}
              onBudgetChange={setBudget}
              onSortChange={setSort}
            />

            {/* Jobs */}

            <div className="space-y-5">
              <AnimatePresence mode="sync" initial={false}>
                {jobs.length > 0 ? (
                  jobs.map((job) => (
                    <Link
                      key={job.id}
                      to={`/freelancer/jobdetails/${job.id}`}
                      className="block"
                    >
                      <JobCard job={job} />
                    </Link>
                  ))
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.2 }}
                    className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-dashed
                    border-[#E9E5DD]
                    bg-white
                    px-6
                    py-16
                    text-center
                  "
                  >
                    <h3 className="text-xl font-semibold text-[#14171A]">
                      No jobs found
                    </h3>

                    <p className="mt-2 max-w-md text-[#8B877F]">
                      We couldn't find any jobs matching your search or filters.
                      Try changing your keywords or adjusting the filters.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Pagination
              page={page}
              totalPages={Math.ceil(count / 5)}
              onPageChange={(newPage) => {
                setPage(newPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </motion.div>
        )}
      </main>
    </div>
  );
}
