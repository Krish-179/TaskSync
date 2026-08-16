import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import FreelancerSidebar from "../../components/freelancer/Sidebar";
import JobSearchBar from "../../components/freelancer/JobSearchBar";
import ContractCard from "../../components/freelancer/ContractCard";
import { getFreelancerContractList } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";
import PageLoader from "../../components/extras/PageLoader";
import Pagination from "../../components/extras/Pagination";

export default function MyContracts() {
  const [contracts, setContracts] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const { showToast } = useToast();
  const [sort, setSort] = useState("newest");

  const fetchContracts = async () => {
  try {

      const { data } = await getFreelancerContractList({
        page,
        search,
        status,
        sort,
      });

      setContracts(data.results);
      setCount(data.count);
    } catch (error) {
      console.log(error);
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [search, status, sort]);

  useEffect(() => {
    fetchContracts();
  }, [page, search, status, sort]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="contracts" />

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
              <h1 className="text-3xl font-bold text-[#14171A]">
                My Contracts
              </h1>

              <p className="mt-2 text-[#8B877F]">
                Continue working on your active projects and keep track of your
                contracts.
              </p>
            </div>

            {/* Search */}

            <JobSearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by project or client..."
            />

            {/* Filters */}

            <div className="grid gap-4 sm:grid-cols-2">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="
                cursor-pointer
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-white
                px-4
                py-3
                outline-none
              "
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="review">Awaiting Review</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="
                cursor-pointer
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-white
                px-4
                py-3
                outline-none
              "
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="deadline">Nearest Deadline</option>
                <option value="highest">Highest Value</option>
                <option value="lowest">Lowest Value</option>
              </select>
            </div>

            {/* Contract List */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#8B877F]">
                  Showing{" "}
                  <span className="font-semibold text-[#14171A]">
                    {contracts.length}
                  </span>{" "}
                  contract{contracts.length !== 1 && "s"}
                </p>
              </div>

              {contracts.length > 0 ? (
                <div className="space-y-5">
                  {contracts.map((contract) => (
                    <Link
                      to={`/freelancer/contractdetails/${contract.id}`}
                      className="block"
                    >
                      <ContractCard key={contract.id} contract={contract} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div
                  className="
                  rounded-3xl
                  border
                  border-dashed
                  border-[#DDD6CA]
                  bg-white
                  px-8
                  py-16
                  text-center
                "
                >
                  <div
                    className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    bg-[#F6F4F0]
                  "
                  >
                    <svg
                      width="34"
                      height="34"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      className="text-[#B5754A]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        d="M8 7V5a4 4 0 118 0v2m-9 0h10a1 1 0 011 1v10a2 2 0 01-2 2H8a2 2 0 01-2-2V8a1 1 0 011-1z"
                      />
                    </svg>
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold text-[#14171A]">
                    No Contracts Found
                  </h2>

                  <p className="mx-auto mt-3 max-w-md leading-7 text-[#8B877F]">
                    We couldn't find any contracts matching your current search
                    or filters.
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setStatus("");
                      setSort("newest");
                    }}
                    className="
                    mt-8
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
                    Clear Filters
                  </button>
                </div>
              )}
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
