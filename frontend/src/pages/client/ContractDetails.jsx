import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  IndianRupee,
  User,
  FileText,
  X,
} from "lucide-react";

import ClientSidebar from "../../components/client/Sidebar";
import ReviewModal from "../../components/review/ReviewModal";
import ReviewSection from "../../components/review/ReviewSection";
import ContractTabs from "../../components/client/ContractTabs";
import ContractStatusBadge from "../../components/client/ContractStatusBadge";
import ReviewCard from "../../components/review/ReviewCard";
import SubmissionCard from "../../components/client/SubmissionCard";
import ApproveSubmissionModal from "../../components/client/ApproveSubmissionModal";
import RequestRevisionModal from "../../components/client/RequestRevisionModal";
import { useToast } from "../../context/ToastContext";
import {
  getContractDetails,
  cancelContract,
  acceptSubmission,
} from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import PageLoader from "../../components/extras/PageLoader";

export default function ContractDetails() {
  const { contractId } = useParams();
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [approving, setApproving] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewPromptDismissed, setReviewPromptDismissed] = useState(false);

  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const fetchData = async () => {
    try {
      const response = await getContractDetails(contractId);
      setData(response.data);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (showCancelModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showCancelModal]);

  const handleConfirmApprove = async (submission) => {
    setApproving(true);
    try {
      await acceptSubmission(submission.id);
      showToast(
        "success",
        "Submission approved",
        "Contract marked as completed.",
      );
      setShowApproveModal(false);
      setSelectedSubmission(null);
      fetchData();
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setApproving(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (
      data?.contract.status === "completed" &&
      !data?.myReview &&
      !reviewPromptDismissed
    ) {
      setShowReviewModal(true);
    }
  }, [data?.contract.status, reviewPromptDismissed]);
  return (
    <div className="min-h-screen bg-[#F6F4F0]">
      <ClientSidebar active="contracts" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
      >
        <main className="min-h-screen p-5 pb-8 lg:ml-72 lg:p-8">
          {loading ? (
            <PageLoader />
          ) : (
            <>
              {/* Back */}

              <Link
                to="/client/contracts"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#8B877F] transition hover:text-[#14171A]"
              >
                <ArrowLeft size={18} />
                Back to Contracts
              </Link>

              {/* Header */}

              <section className="mt-6">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <h1 className="text-3xl font-bold tracking-tight text-[#14171A]">
                      {data?.contract.jobTitle}
                    </h1>

                    <ContractStatusBadge status={data?.contract.status} />
                  </div>

                  {/* Quick Info */}

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6E7378]">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{data?.contract.freelancer.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <IndianRupee size={16} />
                      <span>
                        ₹{Number(data?.contract.agreed_price).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{data?.contract.deadline}</span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}

                <ContractTabs
                  activeTab={activeTab}
                  onChange={setActiveTab}
                  submissionCount={data?.submissions.length}
                />
              </section>
              {/* Content */}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {activeTab === "overview" ? (
                    <section className="mt-8 space-y-6">
                      {/* Contract Details */}
                      <div className="rounded-3xl border border-[#E9E5DD] bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-[#14171A]">
                          Contract Details
                        </h2>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                          <div>
                            <p className="text-sm text-[#8B877F]">Job</p>

                            <p className="mt-1 font-medium text-[#14171A]">
                              {data?.contract.jobTitle}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm text-[#8B877F]">Freelancer</p>

                            <p className="mt-1 font-medium text-[#14171A]">
                              {data?.contract.freelancer.name}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm text-[#8B877F]">
                              Agreed Price
                            </p>

                            <p className="mt-1 font-medium text-[#14171A]">
                              ₹
                              {Number(
                                data?.contract.agreed_price,
                              ).toLocaleString()}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm text-[#8B877F]">Deadline</p>

                            <p className="mt-1 font-medium text-[#14171A]">
                              {data?.contract.deadline}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm text-[#8B877F]">Started On</p>

                            <p className="mt-1 font-medium text-[#14171A]">
                              {new Date(
                                data?.contract.created_at,
                              ).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm text-[#8B877F]">Status</p>

                            <div className="mt-2">
                              <ContractStatusBadge
                                status={data?.contract.status}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Contract Actions */}
                      {data?.contract.status !== "completed" && (
                        <div className="rounded-3xl border border-red-200 bg-white p-6">
                          <h2 className="text-xl font-semibold text-red-600">
                            Cancel Contract
                          </h2>

                          <p className="mt-2 text-sm text-[#8B877F]">
                            Cancelling an active contract will stop all future
                            work. This action cannot be undone.
                          </p>

                          <button
                            onClick={() => setShowCancelModal(true)}
                            className="
                          mt-6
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
                            Cancel Contract
                          </button>
                        </div>
                      )}

                      {data?.contract.status === "completed" && (
                        <>
                          <ReviewSection
                            review={data?.myReview}
                            targetName={data?.contract.freelancer.name}
                            onReview={() => setShowReviewModal(true)}
                            onEdit={() => setShowReviewModal(true)}
                          />
                          <ReviewCard
                            title="Freelancer Review"
                            review={data?.freelancerReview}
                          />
                        </>
                      )}
                    </section>
                  ) : (
                    <section className="mt-8">
                      {data?.submissions.length > 0 ? (
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={data.submissions.length}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-5"
                          >
                            {data.submissions.map((submission) => (
                              <SubmissionCard
                                key={submission.id}
                                submission={submission}
                                onApprove={() => {
                                  setSelectedSubmission(submission);
                                  setShowApproveModal(true);
                                }}
                                onRequestRevision={() => {
                                  setSelectedSubmission(submission);
                                  setShowRevisionModal(true);
                                }}
                              />
                            ))}
                          </motion.div>
                        </AnimatePresence>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="
                          rounded-3xl
                          border
                          border-dashed
                          border-[#D8D3CB]
                          bg-white
                          px-8
                          py-16
                          text-center
                        "
                        >
                          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6F4F0]">
                            <FileText size={30} className="text-[#B5754A]" />
                          </div>

                          <h3 className="mt-6 text-xl font-semibold text-[#14171A]">
                            No Submissions Yet
                          </h3>

                          <p className="mx-auto mt-3 max-w-md leading-7 text-[#8B877F]">
                            The freelancer hasn't submitted any work yet. <br />
                            Submitted work will appear here for your review.
                          </p>
                        </motion.div>
                      )}
                    </section>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </main>
        {/* Modals */}

        <ApproveSubmissionModal
          open={showApproveModal}
          submission={selectedSubmission}
          loading={approving}
          onClose={() => {
            if (approving) return;
            setShowApproveModal(false);
            setSelectedSubmission(null);
          }}
          onConfirm={handleConfirmApprove}
        />

        <RequestRevisionModal
          open={showRevisionModal}
          submission={selectedSubmission}
          contractId={contractId}
          onClose={() => {
            setShowRevisionModal(false);
            setSelectedSubmission(null);
          }}
          onConfirm={fetchData}
        />
        <AnimatePresence>
          {showCancelModal && (
            <>
              {/* Overlay */}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowCancelModal(false)}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              />

              {/* Modal */}

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[51] flex items-center justify-center p-4"
              >
                <div className="w-full max-w-md rounded-3xl bg-white shadow-xl">
                  {/* Header */}

                  <div className="flex items-start justify-between border-b border-[#E9E5DD] p-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[#14171A]">
                        Cancel Contract
                      </h2>

                      <p className="mt-1 text-sm text-[#8B877F]">
                        This action cannot be undone.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowCancelModal(false)}
                      className="rounded-xl p-2 transition hover:bg-[#F6F4F0]"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Body */}

                  <div className="space-y-5 p-6">
                    <p className="leading-7 text-[#6E7378]">
                      Cancelling this contract will immediately stop the project
                      and notify the freelancer. Any future submissions for this
                      contract will no longer be accepted.
                    </p>

                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                      <p className="text-sm text-red-700">
                        If the submitted work only needs small improvements,
                        consider requesting a revision instead of cancelling the
                        contract.
                      </p>
                    </div>
                  </div>

                  {/* Footer */}

                  <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                    <button
                      onClick={() => setShowCancelModal(false)}
                      className="rounded-xl border border-[#E9E5DD] px-5 py-3 font-medium transition hover:bg-[#F6F4F0]"
                    >
                      Keep Contract
                    </button>

                    <button
                      disabled={cancelling}
                      onClick={async () => {
                        try {
                          setCancelling(true);

                          await cancelContract(contractId);

                          showToast(
                            "success",
                            "Contract Cancelled",
                            "Your contract has been cancelled successfully.",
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
                      className={`
                        rounded-xl
                        px-5
                        py-3
                        font-medium
                        text-white
                        transition
                        ${
                          cancelling
                            ? "cursor-not-allowed bg-red-400"
                            : "bg-red-600 hover:bg-red-700"
                        }
                      `}
                    >
                      {cancelling ? "Cancelling..." : "Cancel Contract"}
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
        <ReviewModal
          open={showReviewModal}
          review={data?.myReview}
          targetName={data?.contract.freelancer.name}
          contractId={contractId}
          onClose={() => {
            setReviewPromptDismissed(true);
            setShowReviewModal(false);
          }}
          onSubmit={(data) => {
            fetchData();
            setShowReviewModal(false);
          }}
        />
      </motion.div>
    </div>
  );
}
