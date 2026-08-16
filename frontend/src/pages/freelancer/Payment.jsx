import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import FreelancerSidebar from "../../components/freelancer/Sidebar";
import PaymentSummary from "../../components/freelancer/PaymentSummary";
import PaymentCard from "../../components/freelancer/PaymentCards";
import PageLoader from "../../components/extras/PageLoader";
import getErrorMessage from "../../helper/getErrorMessage";
import { getFreelancerPayment } from "../../services/auth";
import Pagination from "../../components/extras/Pagination";
import { useToast } from "../../context/ToastContext";

const filters = [
  {
    key: "all",
    label: "All",
  },
  {
    key: "released",
    label: "Released",
  },
  {
    key: "processing",
    label: "Processing",
  },
];

export default function Payments() {
  const { showToast } = useToast();
  const [payments, setPayments] = useState([]);
  const [stats, setStats] = useState(null);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const fetchPayments = async () => {
    try {
      const { data } = await getFreelancerPayment({
        page,
        search,
        status: activeFilter === "all" ? undefined : activeFilter,
      });
      setPayments(data.results.payments);
      setStats(data.results.stats);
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
  }, [search, activeFilter]);

  useEffect(() => {
    fetchPayments();
  }, [page, search, activeFilter]);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="payments" />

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
            className="mx-auto max-w-7xl space-y-6"
          >
            <div>
              <h1 className="text-3xl font-bold text-[#14171A]">Payments</h1>

              <p className="mt-2 text-[#6E7378]">
                Track your earnings and payment history.
              </p>
            </div>

            <PaymentSummary stats={stats} />
            <div className="rounded-3xl border border-[#E9E5DD] bg-white p-5">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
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
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-[#B5754A]
                  "
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {filters.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`
                      rounded-full
                      px-4
                      py-2
                      text-sm
                      font-medium
                      transition

                      ${
                        activeFilter === filter.key
                          ? "bg-[#14171A] text-white"
                          : "bg-[#F6F4F0] text-[#6E7378] hover:bg-[#ECE8E0]"
                      }
                    `}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {payments.length > 0 ? (
                payments.map((payment) => (
                  <PaymentCard key={payment.id} payment={payment} />
                ))
              ) : (
                <div className="rounded-3xl border border-[#E9E5DD] bg-white py-20 text-center">
                  <div className="text-5xl">💰</div>

                  <h2 className="mt-5 text-2xl font-semibold text-[#14171A]">
                    No Payments Found
                  </h2>

                  <p className="mt-2 text-[#8B877F]">
                    No payments match your current search or filter.
                  </p>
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
