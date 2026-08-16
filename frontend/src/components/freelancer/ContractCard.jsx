import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  PlayCircle,
  CheckCircle2,
  ClipboardCheck,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const statusConfig = {
  active: {
    label: "Active",
    className: "bg-green-100 text-green-700",
    icon: PlayCircle,
  },
  review: {
    label: "Awaiting Review",
    className: "bg-amber-100 text-amber-700",
    icon: ClipboardCheck,
  },
  completed: {
    label: "Completed",
    className: "bg-blue-100 text-blue-700",
    icon: CheckCircle2,
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-gray-100 text-gray-700",
    icon: XCircle,
  },
};

export default function ContractCard({ contract }) {
  const status = statusConfig[contract.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <div
        className="
            group
            rounded-3xl
            border
            border-[#E9E5DD]
            bg-white
            p-4 sm:p-6
            transition-all
            duration-200
            hover:border-[#D6C7B3]
            hover:shadow-lg
          "
      >
        {/* Header */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h2
              className="
                  line-clamp-2
                  text-lg
                  font-semibold
                  leading-7
                  text-[#14171A]
                  transition-colors
                  group-hover:text-[#B5754A]
                  sm:line-clamp-1
                  sm:text-xl
                "
            >
              {contract.title}
            </h2>

            <div className="mt-3 flex items-center gap-2 text-sm text-[#8B877F]">
              <BriefcaseBusiness size={16} />

              <span className="line-clamp-2 sm:line-clamp-1">
                {contract.client_name}
              </span>
            </div>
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
              ${status.className}
            `}
          >
            <StatusIcon size={14} />
            {status.label}
          </div>
        </div>

        {/* Details */}

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-[#8B877F]">
              <IndianRupee size={17} />

              <span className="text-sm">Contract Value</span>
            </div>

            <p className="mt-1 text-lg font-semibold text-[#14171A] sm:mt-2 sm:text-xl">
              ₹{Number(contract.value).toLocaleString()}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#8B877F]">
              <CalendarDays size={17} />

              <span className="text-sm">Started</span>
            </div>

            <p className="mt-1 text-sm font-semibold text-[#14171A] sm:mt-2 sm:text-base">
              {new Date(contract.created_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#8B877F]">
              <CalendarDays size={17} />

              <span className="text-sm">Deadline</span>
            </div>

            <p className="mt-1 text-sm font-semibold text-[#14171A] sm:mt-2 sm:text-base">
              {new Date(contract.deadline).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Footer */}

        <div
          className="
              mt-6 sm:mt-8  
              flex
              flex-col
              gap-4
              border-t
              border-[#E9E5DD]
              pt-6
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
        >
          <div className="min-w-0">
            <p className="font-medium text-[#14171A]">
              {contract.status === "active" &&
                "Continue working on this project."}

              {contract.status === "review" &&
                "Your submission is awaiting client review."}

              {contract.status === "completed" &&
                "This contract has been completed."}

              {contract.status === "cancelled" &&
                "This contract was cancelled."}
            </p>

            <p className="mt-1 text-sm text-[#8B877F]">
              Open the workspace to view files, submissions and messages.
            </p>
          </div>

          <div
            className="
              ml-auto
              flex
              w-fit
              items-center
              gap-2
              rounded-xl
              border
              border-[#E9E5DD]
              px-4
              py-2.5
              font-medium
              text-[#14171A]
              transition-all
              duration-200
              hover:border-[#B5754A]
                  hover:text-[#B5754A]
              sm:ml-0
            "
          >
            <span>
              {contract.status === "active"
                ? "Continue Working"
                : "View Contract"}
            </span>

            <ArrowRight
              size={18}
              className="
                  transition-transform
                  duration-200
                "
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
