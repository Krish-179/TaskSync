import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

import Navbar from "../../components/extras/Navbar";
import Footer from "../../components/extras/Footer";
import JobsToolbar from "../../components/extras/JobsToolbar";
import JobCard from "../../components/extras/JobCard";
import JobsPagination from "../../components/extras/JobsPagination";
import PageLoader from "../../components/extras/PageLoader";
import getErrorMessage from "../../helper/getErrorMessage";
import { getJobs, getCategories } from "../../services/auth";
import { useToast } from "../../context/ToastContext";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const { showToast } = useToast();
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    budget: "",
    duration: "",
    sort: "newest",
  });

  const debounceRef = useRef(null);

  const fetchJobs = async (searchValue, filtersValue, pageValue) => {
    setLoading(true);
    try {
      const response = await getJobs({
        q: searchValue || undefined,
        category: filtersValue.category || undefined,
        budget: filtersValue.budget || undefined,
        duration: filtersValue.duration || undefined,
        sort: filtersValue.sort || undefined,
        page: pageValue,
        page_size: 5,
      });
      setJobs(response.data.results);
      setTotalCount(response.data.count);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  // Categories: fetch once on mount. Doesn't block the jobs skeleton —
  // if this fails, the toolbar just falls back to "All Categories" only.
  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch((error) => {
        console.error("Failed to load categories:", error);
      });
  }, []);

  // Filters/page changes: fetch immediately.
  useEffect(() => {
    fetchJobs(search, filters, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page]);

  // Search changes: debounce 400ms, reset to page 1.
  const handleSearchChange = (value) => {
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPage(1);
      fetchJobs(value, filters, 1);
    }, 400);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleClear = () => {
    setFilters({ category: "", budget: "", duration: "", sort: "newest" });
    setSearch("");
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / 5));

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <Navbar />

      <main className="pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mx-auto max-w-7xl px-5 py-6 lg:px-8"
        >
          <div className="hidden lg:block">
            <h1 className="text-4xl font-bold text-[#14171A]">Browse Jobs</h1>
            <p className="mt-3 text-[#6E7378]">
              Discover freelance opportunities from verified clients.
            </p>
          </div>

          <div className="lg:mt-8">
            <JobsToolbar
              categories={categories}
              filters={filters}
              search={search}
              totalCount={totalCount}
              onChange={handleFilterChange}
              onSearchChange={handleSearchChange}
              onClear={handleClear}
            />
          </div>

          {/* Jobs */}
          <div className="mt-6 space-y-5">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-40 rounded-2xl border border-[#E9E5DD] bg-white animate-pulse"
                />
              ))
            ) : jobs.length === 0 ? (
              <div className="rounded-2xl border border-[#E9E5DD] bg-white p-16 text-center">
                <p className="text-[#6E7378]">
                  No jobs match your filters — try adjusting or clearing them.
                </p>
              </div>
            ) : (
              jobs.map((job) => <JobCard key={job.id} job={job} publicView />)
            )}
          </div>

          {/* Pagination */}
          {!loading && jobs.length > 0 && (
            <JobsPagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
