import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import FreelancerSidebar from "../../components/freelancer/Sidebar";
import BidStats from "../../components/freelancer/BidStats";
import JobSearchBar from "../../components/freelancer/JobSearchBar";
import BidCard from "../../components/freelancer/BidCard";
import EditProposalModal from "../../components/freelancer/EditProposalModal";
import WithdrawProposalModal from "../../components/freelancer/WithdrawProposalModal";
import BidFilters from "../../components/freelancer/BidFilters";
import Pagination from "../../components/extras/Pagination";

import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getFreelancerBidList,
  withdrawBid,
  updateBid,
} from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";
import PageLoader from "../../components/extras/PageLoader";

export default function MyBids() {
  const [bids, setBids] = useState([]);
  const [count, setCount] = useState(0);
  const [next, setNext] = useState(null);
  const [stats, setStats] = useState(null);
  const [page, setPage] = useState(1);
  const [previous, setPrevious] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const [sort, setSort] = useState("newest");
  const [editOpen, setEditOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  const fetchData = async () => {
    try {
      const { data } = await getFreelancerBidList({
        page,
        search,
        status,
        sort,
      });
      setBids(data.results);
      setCount(data.count);
      setNext(data.next);
      setPrevious(data.previous);
      setStats(data.stats);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search, status, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, status, sort]);

  const [selectedBid, setSelectedBid] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <FreelancerSidebar active="bids" />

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
              <h1 className="text-3xl font-bold text-[#14171A]">My Bids</h1>

              <p className="mt-2 text-[#8B877F]">
                Track all your submitted proposals and monitor their status.
              </p>
            </div>

            {/* Stats */}

            <BidStats stats={stats} />

            {/* Search */}

            <JobSearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search your bids..."
            />

            {/* Filters */}

            <BidFilters
              status={status}
              sort={sort}
              onStatusChange={setStatus}
              onSortChange={setSort}
            />

            {/* Bid List */}

            <div className="space-y-5">
              <AnimatePresence mode="sync" initial={false}>
                {bids.length > 0 ? (
                  bids.map((bid) => (
                    <BidCard
                      key={bid.id}
                      bid={bid}
                      onEdit={() => {
                        setSelectedBid(bid);
                        setEditOpen(true);
                      }}
                      onWithdraw={() => {
                        setSelectedBid(bid);
                        setWithdrawOpen(true);
                      }}
                    />
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-dashed
                    border-[#D9D4CB]
                    bg-white
                    px-6
                    py-20
                    text-center
                  "
                  >
                    <div
                      className="
                      flex
                      h-20
                      w-20
                      items-center
                      justify-center
                      rounded-full
                      bg-[#F6F4F0]
                    "
                    >
                      <BriefcaseBusiness size={36} className="text-[#B5754A]" />
                    </div>

                    <h2 className="mt-6 text-2xl font-semibold text-[#14171A]">
                      No Bids Found
                    </h2>

                    <p className="mt-3 max-w-md leading-7 text-[#8B877F]">
                      You don't have any bids matching your current search or
                      filters.
                    </p>

                    <Link
                      to="/freelancer/jobs"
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
                      Browse Jobs
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Pagination
              onPageChange={(newPage) => {
                setPage(newPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              page={page}
              totalPages={Math.ceil(count / 5)}
            />
          </motion.div>
        )}
      </main>
      <EditProposalModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        bid={selectedBid}
        onSave={async (data) => {
          try {
            await updateBid(selectedBid.job_id, {
              price: data.amount,
              delivery_date: data.deliveryDate,
              proposal: data.coverLetter,
            });

            showToast(
              "success",
              "Bid updated",
              "Your proposal has been updated successfully.",
            );

            setEditOpen(false);

            fetchData(page);
          } catch (error) {
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          }
        }}
      />

      <WithdrawProposalModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        onWithdraw={async () => {
          try {
            const data = { bid_id: selectedBid.id };
            await withdrawBid(data);

            showToast(
              "success",
              "Bid withdrawn",
              "Your proposal has been withdrawn successfully.",
            );

            setWithdrawOpen(false);

            fetchData(page);
          } catch (error) {
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          }
        }}
      />
    </div>
  );
}
