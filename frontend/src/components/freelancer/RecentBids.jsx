import { motion } from "framer-motion";
import { Calendar, IndianRupee, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function RecentBids({ bids, onBidClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-4 sm:p-5 lg:p-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#14171A]">Recent Bids</h2>

          <p className="mt-1 text-sm text-[#8B877F]">
            Track your latest proposals.
          </p>
        </div>

        <Link
          to="/freelancer/bids"
          className="
    group
    inline-flex
    items-center
    gap-1
    text-sm
    font-medium
    text-[#B5754A]
    transition-all
    duration-200
    hover:gap-0.5
    hover:text-[#9E623D]
  "
        >
          <span className="hidden sm:inline">View All</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Bids */}

      <div className="mt-6 space-y-3">
        {bids?.map((bid) => (
          <div
            key={bid.id}
            onClick={() => {
              onBidClick?.(bid.job_id, bid.contract_id);
            }}
            className="
              flex
              flex-col
              gap-4
              rounded-2xl
              border
              border-[#E9E5DD]
              p-5
              lg:flex-row
              lg:items-center
              lg:justify-between
transition-all
duration-200
hover:-translate-y-1
hover:border-[#DCCFBE]
hover:shadow-md
cursor-pointer

            "
          >
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#14171A]">
                {bid.job_title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <div className="flex items-center gap-2 text-[#8B877F]">
                  <IndianRupee size={16} className="text-[#B5754A]" />₹
                  {Number(bid.price).toLocaleString()}
                </div>

                <div className="flex items-center gap-2 text-[#8B877F]">
                  <Calendar size={16} className="text-[#B5754A]" />

                  {bid.delivery_date}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span
                className={`
                  rounded-full
                  px-3
                  py-1
                  text-xs
                  font-semibold

                  ${
                    bid.status === "accepted"
                      ? "bg-green-50 text-green-700"
                      : bid.status === "pending"
                        ? "bg-yellow-50 text-yellow-700"
                        : bid.status === "rejected"
                          ? "bg-red-50 text-red-700"
                          : "bg-gray-100 text-gray-700"
                  }
                `}
              >
                {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
              </span>

              <Link
                to={`/freelancer/bids/${bid.id}`}
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-medium
                  text-[#14171A]
                  hover:text-[#B5754A]
                "
              >
                Details
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
