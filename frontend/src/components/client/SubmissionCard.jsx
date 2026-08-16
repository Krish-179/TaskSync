import { motion } from "framer-motion";
import {
  Calendar,
  FileText,
  Download,
  Clock,
  Archive,
  Image,
} from "lucide-react";
import formatFileSize from "../../helper/formatFileSize";
import downloadFile from "../../helper/downloadFile";
import SubmissionStatusBadge from "./SubmissionStatusBadge";

export default function SubmissionCard({
  submission,
  onApprove,
  onRequestRevision,
}) {
  const fileIcons = {
    image: Image,
    archive: Archive,
    default: FileText,
  };
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
        shadow-sm
      "
    >
      {/* Header */}

      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="flex-1 text-xl font-semibold text-[#14171A]">
            {submission.isLatest ? "Latest Submission" : "Submission"}
          </h2>

          <div className="flex-shrink-0">
            <SubmissionStatusBadge status={submission.status} />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#8B877F]">
          <div className="flex items-center gap-1">
            <Calendar size={15} />
            <span>
              {new Date(submission.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          <span>•</span>

          <span>
            {submission.files.length} File
            {submission.files.length > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Note */}

      {submission.note && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-[#14171A]">
            Submission Message
          </h3>

          <p className="mt-3 leading-7 text-[#6E7378]">{submission.note}</p>
        </div>
      )}

      {/* Files */}

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-[#14171A]">Files</h3>

        <div className="mt-4 space-y-3">
          {submission.files.map((file) => {
            const Icon = fileIcons[file.type] || fileIcons.default;
            return (
              <div
                key={file.id}
                className="
                flex
                flex-col
                gap-3
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#F6F4F0]
                p-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex shrink-0 flex-none h-10 w-10 items-center justify-center rounded-xl bg-white">
                    <Icon size={18} className="text-[#B5754A]" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#14171A]">
                      {file.name}
                    </p>

                    <p className="text-sm text-[#8B877F]">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => downloadFile(file.url, file.name)}
                  className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  px-4
                  py-2.5
                  font-medium
                  transition
                  hover:bg-[#F6F4F0]
                "
                >
                  <Download size={17} />
                  Download
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      {submission.status === "submitted" && (
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={() => onRequestRevision?.(submission)}
            className="
              rounded-xl
              border
              border-amber-200
              px-5
              py-3
              font-medium
              text-amber-700
              transition
              hover:bg-amber-50
            "
          >
            Request Revision
          </button>

          <button
            onClick={() => onApprove?.(submission)}
            className="
              rounded-xl
              bg-[#14171A]
              px-5
              py-3
              font-medium
              text-white
              transition
              hover:bg-[#22262A]
            "
          >
            Approve Submission
          </button>
        </div>
      )}

      {submission.status === "approved" && (
        <div className="mt-8 flex items-center gap-2 rounded-2xl bg-green-50 p-4 text-green-700">
          <Clock size={18} />
          Submission approved successfully.
        </div>
      )}

      {submission.status === "revision_requested" && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-2 rounded-2xl bg-amber-50 p-4 text-amber-700">
            <Clock size={18} />
            Waiting for the freelancer to submit a revised version.
          </div>

          {submission.revision_feedback && (
            <div
              className="
          rounded-2xl
          border
          border-amber-200
          bg-[#FFFBF2]
          p-5
        "
            >
              <h3 className="text-sm font-semibold text-[#14171A]">
                Revision Feedback
              </h3>

              <p className="mt-3 leading-7 text-[#6E7378]">
                {submission.revision_feedback}
              </p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
