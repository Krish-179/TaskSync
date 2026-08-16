import { motion } from "framer-motion";
import { Calendar, Gavel } from "lucide-react";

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

export default function JobCard({ job }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.18,
        ease: "easeOut",
      }}
    >
      <motion.button
        whileTap={{ scale: 0.99 }}
        className="
        w-full
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-5
        text-left
        shadow-sm
        transition-all
        hover:border-[#DDD5CB]
        hover:bg-[#FCFBF9]
      "
      >
        {/* Header */}

        <div className="flex items-start justify-between gap-4">
          <h3 className="min-w-0 flex-1 truncate text-lg font-semibold text-[#14171A]">
            {job.title}
          </h3>

          <div className="flex shrink-0 items-center gap-3">
            <span
              className={`
        inline-flex
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${statusStyles[job.status]}
      `}
            >
              {statusLabels[job.status]}
            </span>

            <span className="text-sm text-[#8B877F] whitespace-nowrap">
              {job.created_at}
            </span>
          </div>
        </div>
        {/* Budget */}

        <p className="mt-2 text-m text-[#8B877F]">
          ₹{job.budget_min.toLocaleString()} – ₹{job.budget_max.toLocaleString()}
        </p>

        {/* Footer */}

        <div className="mt-5 flex items-center justify-between border-t border-[#E9E5DD] pt-3">
          {/* Left */}

          <div className="flex items-center gap-5 text-sm text-[#6E7378]">
            <div className="flex items-center gap-1.5">
              <Gavel size={16} />
              <span>{job.bid_count} Bids</span>
            </div>

            {job.deadline && (
              <div className="flex items-center gap-1.5">
                <Calendar size={16} />
                <span>{job.deadline}</span>
              </div>
            )}
          </div>

          {/* View Details */}

          <button className="rounded-xl bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#25292D]">
            View Details
          </button>
        </div>
      </motion.button>
    </motion.div>
  );
}
