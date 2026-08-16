import { motion } from "framer-motion";
import {
  Archive,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Image,
  XCircle,
} from "lucide-react";
import downloadFile from "../../helper/downloadFile";
import formatFileSize from "../../helper/formatFileSize";

const statusConfig = {
  submitted: {
    label: "Awaiting Review",
    className: "bg-amber-100 text-amber-700",
    icon: Clock3,
  },
  approved: {
    label: "Approved",
    className: "bg-green-100 text-green-700",
    icon: CheckCircle2,
  },
  revision_requested: {
    label: "Revision Requested",
    className: "bg-red-100 text-red-700",
    icon: XCircle,
  },
};

const fileIcons = {
  image: Image,
  archive: Archive,
  default: FileText,
};

export default function WorkSubmissions({ submissions }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="rounded-3xl border border-[#E9E5DD] bg-white p-6"
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Work Submissions
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Every submission made for this contract.
        </p>
      </div>

      {/* List */}

      <div className="mt-8 space-y-6">
        {submissions.map((submission, index) => {
          const StatusIcon = statusConfig[submission.status].icon;

          return (
            <div
              key={submission.id}
              className="rounded-2xl border border-[#E9E5DD]"
            >
              {/* Submission Header */}

              <div className="flex flex-col gap-4 border-b border-[#E9E5DD] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-[#14171A]">
                    Submission #{submissions.length - index}
                  </h3>

                  <p className="mt-1 text-sm text-[#8B877F]">
                    Submitted on {submission.submitted_at}
                  </p>
                </div>

                <div
                  className={`
                    inline-flex
                    w-fit
                    items-center
                    gap-2
                    rounded-full
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    ${statusConfig[submission.status].className}
                  `}
                >
                  <StatusIcon size={14} />
                  {statusConfig[submission.status].label}
                </div>
              </div>

              {/* Message */}

              {submission.note && (
                <div className="border-b border-[#E9E5DD] p-5">
                  <p className="text-sm leading-7 text-[#555555]">
                    {submission.note}
                  </p>
                </div>
              )}

              {/* Files */}

              <div className="space-y-3 p-5">
                {submission.files.map((file) => {
                  const Icon = fileIcons[file.type] || fileIcons.default;

                  return (
                    <div
                      key={file.id}
                      className="
                        flex
                        flex-col
                        gap-4
                        rounded-2xl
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
                        onClick={() =>
                          downloadFile(file.url, file.original_filename)
                        }
                        className="
                          ml-auto
                          flex
                          items-center
                          gap-2
                          rounded-xl
                          border
                          border-[#E9E5DD]
                          bg-white
                          px-4
                          py-2
                          text-sm
                          font-medium
                          transition
                          hover:border-[#B5754A]
                          hover:text-[#B5754A]
                        "
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Feedback */}

              {submission.status === "revision_requested" &&
                submission.revision_feedback && (
                  <div className="border-t border-[#E9E5DD] bg-red-50 p-5">
                    <h4 className="font-medium text-red-700">
                      Client Feedback
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-[#555555]">
                      {submission.revision_feedback}
                    </p>
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
