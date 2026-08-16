import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import ClientSidebar from "../../components/client/Sidebar";
import PageLoader from "../../components/extras/PageLoader";
import ContractCard from "../../components/client/ContractCard";
import ContractFilters from "../../components/client/ContractFilters";
import ContractSort from "../../components/client/ContractSort";
import getErrorMessage from "../../helper/getErrorMessage";
import Pagination from "../../components/extras/Pagination";
import { useToast } from "../../context/ToastContext";
import { getClientContracts } from "../../services/auth";

export default function Contracts() {
  const [contracts, setContracts] = useState([]);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [contractCounts, setContractCounts] = useState(null);
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const { state } = useLocation();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(state ? state.filter : "all");
  const [sort, setSort] = useState("newest");

  const fetchData = async () => {
    try {
      const { data } = await getClientContracts({
        page,
        search,
        status: filter,
        ordering: sort,
      });

      setContracts(data.results);
      setCount(data.count);
      setContractCounts(data.counts);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, [page, search, filter, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="contracts" />

      <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
        {loading ? (
          <PageLoader />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
          >
            {/* Header */}

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-[#14171A]">Contracts</h1>

                <p className="mt-2 text-[#8B877F]">
                  Manage all your active and completed contracts.
                </p>
              </div>

              {/* Search */}

              <div className="relative w-full lg:w-80">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B877F]"
                />

                <input
                  type="text"
                  placeholder="Search contracts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="
                  w-full
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  bg-white
                  py-3
                  pl-11
                  pr-4
                  outline-none
                  transition
                  focus:border-[#14171A]
                "
                />
              </div>
            </div>

            {/* Filters */}

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <ContractFilters
                active={filter}
                onChange={setFilter}
                counts={contractCounts}
              />

              <ContractSort value={sort} onChange={setSort} />
            </div>
            {/* Contracts */}

            <div className="mt-8">
              <AnimatePresence mode="popLayout">
                {contracts.length ? (
                  <motion.div className="space-y-5" key={filter}>
                    {contracts.map((contract) => (
                      <Link
                        key={contract.id}
                        to={`/client/contractdetails/${contract.id}`}
                        className="block"
                      >
                        <ContractCard contract={contract} />
                      </Link>
                    ))}
                  </motion.div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-[#E9E5DD] bg-white py-24 text-center">
                    <h2 className="text-2xl font-semibold text-[#14171A]">
                      No contracts found
                    </h2>

                    <p className="mt-3 text-[#8B877F]">
                      Try adjusting your search or filters.
                    </p>
                  </div>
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
