import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { getClientPayments } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";

import ClientSidebar from "../../components/client/Sidebar";

import PaymentSummary from "../../components/client/PaymentSummary";
import PaymentFilters from "../../components/client/PaymentFilters";
import PaymentCard from "../../components/client/PaymentCard";
import ContractSort from "../../components/client/ContractSort";
import PageLoader from "../../components/extras/PageLoader";
import Pagination from "../../components/extras/Pagination";

export default function Payments() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const { showToast } = useToast();
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(1);
  const [paymentCounts, setPaymentCounts] = useState(1);
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    held: 0,
    released: 0,
    refunded: 0,
    failed: 0,
  });
  const fetchPayments = async () => {
    try {
      const { data } = await getClientPayments({
        page,
        search,
        status: filter,
        ordering: sort,
      });

      setPayments(data.results.payments);
      setSummary(data.results.summary);
      setPaymentCounts(data.results.counts);
      setCount(data.count);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [page, search, filter, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="payments" />

      <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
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
            {/* Header */}

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-[#14171A]">Payments</h1>

                <p className="mt-2 text-[#8B877F]">
                  Track all escrow payments and releases.
                </p>
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B877F]"
                />

                <input
                  type="text"
                  placeholder="Search payments..."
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

            {/* Summary */}

            <div className="mt-8">
              <PaymentSummary summary={summary} />
            </div>

            {/* Filters */}

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <PaymentFilters
                active={filter}
                onChange={setFilter}
                counts={{
                  all: payments.length,
                  held: payments.filter((p) => p.status === "held").length,
                  released: payments.filter((p) => p.status === "released")
                    .length,
                  refunded: payments.filter((p) => p.status === "refunded")
                    .length,
                  failed: payments.filter((p) => p.status === "failed").length,
                }}
              />

              <ContractSort value={sort} onChange={setSort} />
            </div>

            {/* Payments */}

            <div className="mt-8">
              <AnimatePresence mode="wait">
                {payments.length ? (
                  <motion.div
                    key={filter + search + sort}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    {payments.map((payment) => (
                      <PaymentCard key={payment.id} payment={payment} />
                    ))}
                  </motion.div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-[#E9E5DD] bg-white py-24 text-center">
                    <h2 className="text-2xl font-semibold text-[#14171A]">
                      No payments found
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
