import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Calendar,
  IndianRupee,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 280,
          damping: 30,
        },
      }}
      whileHover={{
        y: -3,
        transition: { duration: 0.15 },
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
        shadow-sm
        transition
        hover:border-[#DCCFBE]
        hover:shadow-md
        cursor-pointer
      "
    >
      {/* Header */}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold text-[#14171A] sm:text-xl">
            {job.title}
          </h2>

          <div className="mt-3 flex items-center gap-2 text-sm text-[#8B877F]">
            <BriefcaseBusiness size={16} />

            <span className="truncate">{`${job.client_first_name} ${job.client_last_name}`}</span>
          </div>
        </div>

        <span
          className="
            shrink-0
            rounded-full
            bg-green-50
            px-3
            py-1
            text-xs
            font-semibold
            text-green-700
          "
        >
          Open
        </span>
      </div>

      {/* Description */}

      <p className="mt-5 line-clamp-2 leading-7 text-[#6E7378]">
        {job.description}
      </p>

      {/* Category */}

      <div className="mt-5">
        <span
          className="
            rounded-full
            bg-[#F6F4F0]
            px-3
            py-1.5
            text-sm
            font-medium
            text-[#14171A]
          "
        >
          {job.category}
        </span>
      </div>

      {/* Details */}

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="
    flex
    flex-col
    gap-5
    sm:flex-row
    sm:flex-wrap
    sm:gap-10
  "
        >
          <div className="flex items-center gap-2">
            <IndianRupee size={17} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Budget</p>

              <p className="font-semibold text-[#14171A]">
                ₹{Number(job.budget_min).toLocaleString()} - ₹
                {Number(job.budget_max).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={17} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Deadline</p>

              <p className="font-semibold text-[#14171A]">{job.deadline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users size={17} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Bids</p>

              <p className="font-semibold text-[#14171A]">{job.bid_count}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end lg:ml-auto">
          <Link
            to={`/freelancer/jobdetails/${job.id}`}
            className="
      group
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-xl
      border
      border-[#E9E5DD]
      px-4
      py-2.5
      text-sm
      font-medium
      text-[#14171A]
      transition
      hover:border-[#14171A]
    "
          >
            View Details
            <ArrowRight
              size={16}
              className="
        transition-transform
        duration-200
        group-hover:translate-x-1
      "
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
