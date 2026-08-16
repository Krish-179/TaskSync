import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  IndianRupee,
  CalendarDays,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  withdrawn: "bg-gray-100 text-gray-700",
};

export default function BidCard({ bid, onEdit, onWithdraw }) {
  const destination =
    bid.status === "accepted"
      ? `/freelancer/contractdetails/${bid.contract_id}`
      : `/freelancer/jobdetails/${bid.job_id}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{
        duration: 0.22,
        ease: "easeOut",
      }}
      whileHover={{
        y: -4,
      }}
    >
      <Link
        to={destination}
        state={
          bid.status === "pending"
            ? {
                id: bid.id,
                price: bid.price,
                delivery: bid.delivery_date,
                pitch: bid.pitch,
              }
            : undefined
        }
      >
        <div
          className="
            group
            rounded-3xl
            border
            border-[#E9E5DD]
            bg-white
            p-6
            shadow-sm
            transition-all
            duration-200
            hover:border-[#D6C7B3]
            hover:shadow-lg
          "
        >
          {/* Header */}

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h2
                className="
    text-lg
    font-semibold
    leading-7
    text-[#14171A]
    break-words
    sm:truncate
    sm:text-xl
  "
              >
                {bid.title}
              </h2>

              <div className="mt-3 flex items-center gap-2 text-sm text-[#8B877F]">
                <BriefcaseBusiness size={16} />

                <span className="truncate">{bid.client_name}</span>
              </div>
            </div>

            <span
              className={`
                shrink-0
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold
                capitalize
                ${statusStyles[bid.status]}
              `}
            >
              {bid.status}
            </span>
          </div>

          {/* Stats */}

          <div className="mt-8 divide-y divide-[#E9E5DD] rounded-2xl border border-[#E9E5DD]">
            <div className="flex items-center justify-between p-5">
              <span className="text-[#8B877F] ms-1">Your Bid</span>
              <span className="text-md font-semibold text-[#14171A] me-1">
                ₹{bid.price}
              </span>
            </div>

            <div className="flex items-center justify-between p-5">
              <span className="text-[#8B877F] ms-1">Delivery</span>
              <span className="text-md font-semibold text-[#14171A] me-1">
                {bid.delivery_remaining}
              </span>
            </div>

            <div className="flex items-center justify-between p-5">
              <span className="text-[#8B877F] ms-1">Submitted</span>
              <span className="text-md font-semibold text-[#14171A] me-1">
                {bid.submitted_at}
              </span>
            </div>
          </div>
          {/* Footer */}

          <div
            className="
    mt-8
    flex
    flex-col
    gap-5
    border-t
    border-[#E9E5DD]
    pt-6
    sm:flex-row
    sm:items-center
    sm:justify-between
  "
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#14171A]">
                {bid.status === "pending" &&
                  "Waiting for the client to review your proposal."}

                {bid.status === "accepted" &&
                  "Congratulations! Your proposal has been accepted."}

                {bid.status === "rejected" &&
                  "Unfortunately this proposal wasn't selected."}

                {bid.status === "withdrawn" && "You withdrew this proposal."}
              </p>

              <p className="mt-1 text-sm text-[#8B877F]">
                {bid.status === "pending" &&
                  "You can still edit or withdraw your bid."}

                {bid.status === "accepted" &&
                  "Open the contract to continue working."}

                {bid.status === "rejected" &&
                  "Keep applying to similar projects."}

                {bid.status === "withdrawn" &&
                  "Browse other projects to submit a new bid."}
              </p>
            </div>

            <div
              className="
    flex
    flex-col
    gap-3
    sm:flex-row
    sm:items-center
  "
            >
              {bid.status === "pending" && (
                <>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onWithdraw?.();
                    }}
                    className="
                      rounded-xl
                      border
                      border-red-200
                      px-4
                      py-2.5
                      text-sm
                      font-medium
                      text-red-600
                      transition
                      hover:bg-red-50
                    "
                  >
                    Withdraw
                  </button>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onEdit?.();
                    }}
                    className="
                      rounded-xl
                      bg-[#14171A]
                      px-5
                      py-2.5
                      text-sm
                      font-medium
                      text-white
                      transition
                      hover:bg-[#25292D]
                    "
                  >
                    Edit Proposal
                  </button>
                </>
              )}

              {bid.status === "accepted" && (
                <button
                  className="
                    rounded-xl
                    bg-[#14171A]
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    transition
                    hover:bg-[#25292D]
                  "
                >
                  View Contract
                </button>
              )}

              {bid.status === "rejected" && (
                <button
                  className="
                    rounded-xl
                    bg-[#14171A]
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    transition
                    hover:bg-[#25292D]
                  "
                >
                  View Job
                </button>
              )}

              {bid.status === "withdrawn" && (
                <button
                  className="
                     rounded-xl
                    bg-[#14171A]
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    transition
                    hover:bg-[#25292D]
                  "
                >
                  Browse Similar
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
