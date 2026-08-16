import { motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  CircleX,
  Upload,
  Clock3,
} from "lucide-react";

export default function ContractActions({
  contract,
  latestSubmission,
  onSubmitWork,
  onEditSubmission,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Contract Actions
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Manage the current state of this contract.
        </p>
      </div>

      {/* Active */}

      {contract?.status === "active" && (
        <div className="mt-8">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <Clock3 size={20} className="mt-0.5 text-blue-600" />

              <div>
                <h3 className="font-semibold text-[#14171A]">
                  Project In Progress
                </h3>

                <p className="mt-1 text-sm leading-6 text-[#6E7378]">
                  Continue working on the project. Once you've completed all
                  agreed work, submit it for client review.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  if (latestSubmission?.status === "submitted")
                    onEditSubmission(latestSubmission);
                  else onSubmitWork();
                }}
                className="
                  flex
                  items-center
                  gap-2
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
                <Upload size={18} />

                {latestSubmission?.status === "submitted"
                  ? "Edit Submission"
                  : "Submit Work"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Awaiting Review */}

      {contract.status === "review" && (
        <div className="mt-8 rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <ClipboardCheck size={22} className="mt-0.5 text-amber-600" />

            <div>
              <h3 className="font-semibold text-[#14171A]">
                Awaiting Client Review
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#6E7378]">
                Your latest submission has been sent to the client. You'll be
                notified once it's approved or if revisions are requested.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Completed */}

      {contract.status === "completed" && (
        <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={22} className="mt-0.5 text-green-600" />

            <div>
              <h3 className="font-semibold text-[#14171A]">
                Contract Completed
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#6E7378]">
                Congratulations! The client has approved your work and the
                payment has been released successfully.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cancelled */}

      {contract.status === "cancelled" && (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <div className="flex items-start gap-3">
            <CircleX size={22} className="mt-0.5 text-gray-600" />

            <div>
              <h3 className="font-semibold text-[#14171A]">
                Contract Cancelled
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#6E7378]">
                This contract has been cancelled. Previous submissions and
                project information remain available for reference.
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
}
