import { motion } from "framer-motion";
import { Calendar, IndianRupee, Star } from "lucide-react";

export default function BidCard({
  bid,
  onViewProfile,
  onAccept,
  onReject,
  onViewContract,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      transition={{
        duration: 0.2,
      }}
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

      <div className="space-y-4">
        {/* Name + Rating */}

        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#14171A]">
            {bid.freelancer.name}
          </h3>

          <div className="flex items-center gap-1 text-sm text-[#8B877F]">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />

            {bid.freelancer.rating_avg}
          </div>
        </div>

        {/* Price + Delivery */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 font-semibold text-[#14171A]">
            <IndianRupee size={16} />

            {Number(bid.price).toLocaleString()}
          </div>

          <div className="flex items-center gap-1 text-sm text-[#8B877F]">
            <Calendar size={15} />
            {bid.days_left} Days Left
          </div>
        </div>
      </div>

      {/* Proposal */}

      <p className="mt-5 line-clamp-4 text-[15px] leading-7 text-[#6E7378] lg:line-clamp-3">
        {bid.pitch}
      </p>

      {/* Skills */}

      <div className="mt-5 flex flex-wrap gap-2">
        {bid.freelancer.skills.map((skill) => (
          <span
            key={skill}
            className="
              rounded-full
              bg-[#F6F4F0]
              px-3
              py-1
              text-xs
              font-medium
              text-[#6E7378]
            "
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Actions */}

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onViewProfile?.(bid)}
          className="
      w-full
      rounded-xl
      border
      border-[#E9E5DD]
      px-4
      py-3
      font-medium
      transition
      hover:bg-[#F6F4F0]
      lg:w-auto
    "
        >
          View Profile
        </motion.button>

        {bid.status === "pending" && (
          <div className="grid grid-cols-2 gap-3 lg:flex">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onReject?.(bid)}
              className="
          rounded-xl
          border
          border-red-200
          px-4
          py-3
          font-medium
          text-red-600
          transition
          hover:bg-red-50
        "
            >
              Reject
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAccept?.(bid)}
              className="
          rounded-xl
          bg-[#14171A]
          px-4
          py-3
          font-medium
          text-white
          transition
          hover:bg-[#22262A]
        "
            >
              Accept
            </motion.button>
          </div>
        )}

        {bid.status === "accepted" && (
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">
              ✓ Accepted
            </span>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewContract?.(bid)}
              className="
          rounded-xl
          bg-[#14171A]
          px-4
          py-2.5
          text-sm
          font-medium
          text-white
          transition
          hover:bg-[#25292D]
        "
            >
              View Contract
            </motion.button>
          </div>
        )}

        {bid.status === "rejected" && (
          <span className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
            Rejected
          </span>
        )}

        {bid.status === "withdrawn" && (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
            Withdrawn
          </span>
        )}
      </div>
    </motion.div>
  );
}
