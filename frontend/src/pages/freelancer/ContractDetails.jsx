import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import FreelancerSidebar from "../../components/freelancer/Sidebar";
import SubmitWorkModal from "../../components/freelancer/SubmitWorkModal";
import ContractHeader from "../../components/freelancer/ContractHeader";
import ContractInfo from "../../components/freelancer/ContractInfo";
import ContractTimeline from "../../components/freelancer/ContractTimeline";
import DescriptionCard from "../../components/freelancer/DescriptionCard";
import WorkSubmissions from "../../components/freelancer/WorkSubmissions";
import ContractActions from "../../components/freelancer/ContractActions";
import ReviewModal from "../../components/review/ReviewModal";
import ReviewSection from "../../components/review/ReviewSection";
import ReviewCard from "../../components/review/ReviewCard";
import getErrorMessage from "../../helper/getErrorMessage";
import PageLoader from "../../components/extras/PageLoader";
import {
  getFreelancerContractDetails,
  updateSubmissions,
  createSubmissions,
} from "../../services/auth";
import { useToast } from "../../context/ToastContext";

export default function ContractDetails() {
  const { contractId } = useParams();
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const [myReview, setMyReview] = useState(null);
  const [clientReview, setClientReview] = useState(null);
  const [contract, setContract] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [reviewPromptDismissed, setReviewPromptDismissed] = useState(false);
  const [editingSubmission, setEditingSubmission] = useState(null);
  const [submittingWork, setSubmittingWork] = useState(false);

  const fetchContract = async () => {
    try {
      setLoading(true);

      const { data } = await getFreelancerContractDetails(contractId);

      setContract(data);
      setMyReview(data.my_review);
      setClientReview(data.client_review);
      setSubmissions(data.submissions);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContract();
  }, [contractId]);

  useEffect(() => {
    if (
      contract?.status === "completed" &&
      !myReview &&
      !reviewPromptDismissed
    ) {
      setShowReviewModal(true);
    }
  }, [contract?.status, myReview, reviewPromptDismissed]);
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
            className="mx-auto max-w-7xl space-y-6"
          >
            {/* Back */}

            <Link
              to="/freelancer/contracts"
              className="
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-[#6E7378]
              transition
              hover:text-[#14171A]
            "
            >
              <ArrowLeft size={18} />
              Back to Contracts
            </Link>

            {/* Header */}

            <ContractHeader contract={contract} />

            {/* Top Section */}
            <div className="grid gap-6 xl:grid-cols-5">
              <div className="xl:col-span-2">
                <ContractInfo contract={contract} submissions={submissions} />
              </div>

              <div className="xl:col-span-3">
                <ContractTimeline
                  contract={contract}
                  submissions={submissions}
                />
              </div>
            </div>

            {/* Description */}
            <DescriptionCard
              title="Project Description"
              subtitle="Project requirements agreed upon in this contract."
              description={contract.description}
            />

            {/* Work Submissions */}

            {contract.status === "active" && submissions.length > 0 && (
              <WorkSubmissions submissions={submissions} />
            )}

            {/* Actions */}

            {contract.status !== "completed" ? (
              <ContractActions
                contract={contract}
                latestSubmission={submissions.find((s) => s.is_latest)}
                onSubmitWork={() => {
                  setEditingSubmission(null);
                  setShowSubmitModal(true);
                }}
                onEditSubmission={(submission) => {
                  setEditingSubmission(submission);
                  setShowSubmitModal(true);
                }}
              />
            ) : (
              <>
                <ReviewSection
                  review={myReview}
                  targetName={contract.client_name}
                  onReview={() => setShowReviewModal(true)}
                  onEdit={() => setShowReviewModal(true)}
                />
                <ReviewCard title="Client Review" review={clientReview} />
              </>
            )}
          </motion.div>
        )}
      </main>
      <SubmitWorkModal
        open={showSubmitModal}
        submission={editingSubmission}
        loading={submittingWork}
        onClose={() => {
          if (submittingWork) return;

          setEditingSubmission(null);
          setShowSubmitModal(false);
        }}
        onSubmit={async (data) => {
          try {
            setSubmittingWork(true);

            const formData = new FormData();

            formData.append("message", data.message);

            data.files.forEach((file) => {
              if (file instanceof File) {
                formData.append("files", file);
              }
            });

            data.deletedFileIds.forEach((id) => {
              formData.append("remove_files", id);
            });

            if (data.id) {
              await updateSubmissions(data.id, formData);
              await fetchContract();

              showToast(
                "success",
                "Submission updated",
                "Your submission has been updated.",
              );
            } else {
              await createSubmissions(contractId, formData);
              await fetchContract();

              showToast(
                "success",
                "Work submitted",
                "Your work has been submitted successfully.",
              );
            }

            setEditingSubmission(null);
            setShowSubmitModal(false);
          } catch (error) {
            const { title, message } = getErrorMessage(error);
            showToast("error", title, message);
          } finally {
            setSubmittingWork(false);
          }
        }}
      />
      <ReviewModal
        open={showReviewModal}
        review={myReview}
        contractId={contractId}
        targetName={contract?.client_name}
        onClose={() => {
          setReviewPromptDismissed(true);
          setShowReviewModal(false);
        }}
        onSubmit={(data) => {
          fetchContract();
          setShowReviewModal(false);
        }}
      />
    </div>
  );
}
