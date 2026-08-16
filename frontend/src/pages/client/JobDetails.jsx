import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  FolderKanban,
  IndianRupee,
  Pencil,
} from "lucide-react";

import ClientSidebar from "../../components/client/Sidebar";
import JobTabs from "../../components/client/JobTabs";
import JobModal from "../../components/client/JobModal";
import BidCard from "../../components/client/BidCard";
import FreelancerProfileModal from "../../components/client/FreelancerProfileModal";
import BidFilters from "../../components/client/BidFilters";
import BidSort from "../../components/client/BidSort";
import AcceptBidModal from "../../components/client/AcceptBidModal";
import PageLoader from "../../components/extras/PageLoader";
import RejectBidModal from "../../components/client/RejectBidModal";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";
import { getJobDetails, cancelJob, acceptBid } from "../../services/auth";

export default function JobDetails() {
  const navigate = useNavigate();
  const { jobId } = useParams();
  const { showToast } = useToast();
  const [cancelling, setCancelling] = useState(false);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBid, setSelectedBid] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const handleConfirmAccept = async (bid) => {
    setAccepting(true);
    try {
      const response = await acceptBid(bid.id);
      showToast("success", "Bid accepted", "Contract created successfully.");
      setShowAcceptModal(false);
      setSelectedBid(null);
      // adjust to your actual contract workspace route:
      navigate(`/client/contractdetails/${response.data.contract_id}`);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setAccepting(false);
    }
  };

  const fetchData = async () => {
    try {
      const response = await getJobDetails(jobId);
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

  const statusStyles = {
    open: "bg-green-100 text-green-700",
    in_progress: "bg-blue-100 text-blue-700",
    completed: "bg-gray-100 text-gray-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const statusLabels = {
    open: "Open",
    in_progress: "In Progress",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const filteredBids = data?.bids
    .filter((bid) => {
      if (filter === "all") return true;
      return bid.status === filter;
    })
    .sort((a, b) => {
      switch (sort) {
        case "lowest_price":
          return a.price - b.price;

        case "highest_rating":
          return b.freelancer.ratingAvg - a.freelancer.ratingAvg;

        case "fastest_delivery":
          return a.deliveryDays - b.deliveryDays;

        default:
          return b.id - a.id;
      }
    });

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
        {/* Everything inside <main> except modals */}

        <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
          {/* Back */}
          {loading ? (
            <PageLoader />
          ) : (
            <>
              <Link
                to="/client/jobs"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#8B877F] transition hover:text-[#14171A]"
              >
                <ArrowLeft size={18} />
                Back to Jobs
              </Link>

              {/* Header */}

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05,
                  duration: 0.3,
                }}
              >
                <section className="mt-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h1 className="text-3xl font-bold tracking-tight text-[#14171A]">
                            {data?.job.title}
                          </h1>

                          <span
                            className={`
                      mt-4
                      inline-flex
                      rounded-full
                      px-4
                      py-2
                      text-sm
                      font-semibold
                      ${statusStyles[data?.job.status]}
                    `}
                          >
                            {statusLabels[data?.job.status]}
                          </span>
                        </div>

                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                          {data?.job.status === "open" && (
                            <>
                              <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setShowEditModal(true)}
                                className="
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-[#E9E5DD]
          bg-white
          px-5
          py-3
          font-medium
          text-[#14171A]
          transition
          hover:bg-[#F6F4F0]
        "
                              >
                                <Pencil size={18} />
                                Edit Job
                              </motion.button>

                              <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setShowCancelModal(true)}
                                className="
          inline-flex
          items-center
          justify-center
          rounded-xl
          border
          border-red-200
          px-5
          py-3
          font-medium
          text-red-600
          transition
          hover:bg-red-50
        "
                              >
                                Cancel Job
                              </motion.button>
                            </>
                          )}

                          {(data?.job.status === "in_progress" ||
                            data?.job.status === "completed") && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                navigate(
                                  `/client/contractdetails/${data.contractId}`,
                                );
                              }}
                              className="
                                inline-flex
                                items-center
                                justify-center
                                rounded-xl
                                bg-[#14171A]
                                px-5
                                py-3
                                font-medium
                                text-white
                                transition
                                hover:bg-[#25292D]
                              "
                            >
                              View Contract
                            </motion.button>
                          )}

                          {data?.job.status === "cancelled" && (
                            <span
                              className="
                                inline-flex
                                items-center
                                rounded-xl
                                bg-red-50
                                px-5
                                py-3
                                text-sm
                                font-medium
                                text-red-600
                              "
                            >
                              This job has been cancelled
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quick Info */}

                      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6E7378]">
                        <div className="flex items-center gap-2">
                          <FolderKanban size={16} />
                          <span>{data?.job.category_name}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <IndianRupee size={16} />
                          <span>
                            {data?.job.budget_min.toLocaleString()} –{" "}
                            {data?.job.budget_max.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>
                            {new Date(data?.job.deadline).toLocaleDateString(
                              "en-GB",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <JobTabs
                    activeTab={activeTab}
                    onChange={setActiveTab}
                    bidCount={data?.job.bid_count}
                  />
                </section>
              </motion.section>
              {/* Content */}

              {activeTab === "overview" ? (
                <section className="mt-8 space-y-6">
                  {/* Description */}

                  <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1,
                      duration: 0.3,
                    }}
                    className="rounded-3xl border border-[#E9E5DD] bg-white p-7 shadow-sm"
                  >
                    <h2 className="text-xl font-semibold text-[#14171A]">
                      Description
                    </h2>

                    <p className="mt-5 leading-8 text-[#6E7378]">
                      {data?.job.description}
                    </p>
                  </motion.section>

                  {/* Project Details */}

                  <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1,
                      duration: 0.3,
                    }}
                    className="rounded-3xl border border-[#E9E5DD] bg-white p-7 shadow-sm"
                  >
                    <div className="border-b border-[#F1EEE8] px-7 py-5">
                      <h2 className="text-xl font-semibold text-[#14171A]">
                        Project Details
                      </h2>
                    </div>

                    <div className="divide-y divide-[#F3F0EB]">
                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Category
                        </span>

                        <span className="font-medium text-[#14171A]">
                          {data?.job.category_name}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Budget
                        </span>

                        <span className="font-medium text-[#14171A]">
                          ₹{data?.job.budget_min.toLocaleString()} – ₹
                          {data?.job.budget_max.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Deadline
                        </span>

                        <span className="font-medium text-[#14171A]">
                          {new Date(data?.job.deadline).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Status
                        </span>

                        <span
                          className={`
                      inline-flex
                      w-fit
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      ${statusStyles[data?.job.status]}
                    `}
                        >
                          {statusLabels[data?.job.status]}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Created
                        </span>

                        <span className="font-medium text-[#14171A]">
                          {data?.job.created_at}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-[#8B877F]">
                          Last Updated
                        </span>

                        <span className="font-medium text-[#14171A]">
                          {data?.job.updated_at}
                        </span>
                      </div>
                    </div>
                  </motion.section>
                </section>
              ) : (
                <section className="mt-8">
                  <div className="rounded-3xl border border-[#E9E5DD] bg-white p-7 shadow-sm">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-[#14171A]">
                          Proposals
                        </h2>

                        <p className="mt-1 text-sm text-[#8B877F]">
                          Review proposals submitted by freelancers.
                        </p>
                      </div>

                      <span className="rounded-full bg-[#F6F4F0] px-4 py-2 text-sm font-semibold text-[#14171A]">
                        {data?.job.bid_count} Proposals
                      </span>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <BidFilters
                        active={filter}
                        onChange={setFilter}
                        counts={{
                          all: data?.bids?.length,
                          pending: data?.bids.filter(
                            (b) => b.status === "pending",
                          ).length,
                          accepted: data?.bids.filter(
                            (b) => b.status === "accepted",
                          ).length,
                          rejected: data?.bids.filter(
                            (b) => b.status === "rejected",
                          ).length,
                        }}
                      />

                      <BidSort value={sort} onChange={setSort} />
                    </div>

                    <motion.div layout className="mt-6 space-y-5">
                      {filteredBids.length ? (
                        filteredBids.map((bid) => (
                          <BidCard
                            key={bid.id}
                            bid={bid}
                            onViewContract={() => {
                              navigate(
                                `/client/contractdetails/${data.contractId}`,
                              );
                            }}
                            onViewProfile={() => {
                              setSelectedBid(bid);
                              setShowProfile(true);
                            }}
                            onAccept={() => {
                              setSelectedBid(bid);
                              setShowAcceptModal(true);
                            }}
                            onReject={() => {
                              setSelectedBid(bid);
                              setShowRejectModal(true);
                            }}
                          />
                        ))
                      ) : (
                        <div className="rounded-3xl border border-dashed border-[#E9E5DD] py-20 text-center">
                          <h3 className="text-lg font-semibold text-[#14171A]">
                            No proposals found
                          </h3>

                          <p className="mt-2 text-[#8B877F]">
                            Try another filter or wait for freelancers to submit
                            proposals.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      </motion.div>
      <JobModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={fetchData}
        mode="edit"
        job={data?.job}
      />
      <AnimatePresence>
        {showCancelModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCancelModal(false)}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-xl">
                <h2 className="text-2xl font-bold text-[#14171A]">
                  Cancel Job?
                </h2>

                <p className="mt-3 leading-7 text-[#6E7378]">
                  This job will stop accepting new bids and will become
                  unavailable to freelancers.
                </p>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    onClick={() => setShowCancelModal(false)}
                    className="
                rounded-xl
                border
                border-[#E9E5DD]
                px-5
                py-3
                font-medium
                transition
                hover:bg-[#F6F4F0]
              "
                  >
                    Keep Job
                  </button>

                  <button
                    disabled={cancelling}
                    onClick={async () => {
                      try {
                        setCancelling(true);
                        await cancelJob(jobId);

                        showToast(
                          "success",
                          "Job Cancelled",
                          "Your job has been cancelled successfully.",
                        );

                        fetchData();
                        setShowCancelModal(false);
                      } catch (error) {
                        const { title, message } = getErrorMessage(error);
                        showToast("error", title, message);
                      } finally {
                        setCancelling(false);
                      }
                    }}
                    className="
                rounded-xl
                bg-red-600
                px-5
                py-3
                font-medium
                text-white
                transition
                hover:bg-red-700
              "
                  >
                    Cancel Job
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <FreelancerProfileModal
        open={showProfile}
        freelancer={selectedBid?.freelancer}
        onClose={() => {
          setShowProfile(false);
          setSelectedBid(null);
        }}
        onAccept={() => {
          setShowProfile(false);
          setShowAcceptModal(true);
        }}
      />
      <AcceptBidModal
        open={showAcceptModal}
        bid={selectedBid}
        loading={accepting}
        onClose={() => {
          if (accepting) return; // don't allow closing mid-request
          setShowAcceptModal(false);
          setSelectedBid(null);
        }}
        onConfirm={handleConfirmAccept}
      />

      <RejectBidModal
        open={showRejectModal}
        bid={selectedBid}
        onClose={() => {
          setShowRejectModal(false);
          setSelectedBid(null);
        }}
        onConfirm={(bid) => {
          fetchData();
          setShowRejectModal(false);
          setSelectedBid(null);
        }}
      />
    </div>
  );
}
