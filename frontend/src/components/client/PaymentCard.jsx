import { motion } from "framer-motion";
import { IndianRupee, Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PaymentStatusBadge from "./PaymentStatusBadge";

export default function PaymentCard({ payment }) {
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: 10,
      }}
      transition={{
        duration: 0.22,
        ease: "easeOut",
      }}
      whileHover={{
        y: -3,
        transition: {
          duration: 0.15,
        },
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

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="truncate text-lg sm:text-xl font-semibold text-[#14171A]">
              {payment.jobTitle}
            </h2>

            <div className="shrink-0">
              <PaymentStatusBadge status={payment.status} />
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-[#8B877F]">
            <User size={16} />

            <span className="truncate">{payment.freelancerName}</span>
          </div>
        </div>
      </div>

      {/* Details + Footer */}

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <IndianRupee size={18} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Amount</p>

              <p className="font-semibold text-[#14171A]">
                ₹{Number(payment.amount).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Created</p>

              <p className="font-semibold text-[#14171A]">
                {new Date(payment.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          {payment.status === "held" && payment.heldAt && (
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-[#B5754A]" />

              <div>
                <p className="text-xs text-[#8B877F]">Held Since</p>

                <p className="font-semibold text-[#14171A]">
                  {new Date(payment.heldAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          )}

          {payment.status === "released" && payment.releasedAt && (
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-[#B5754A]" />

              <div>
                <p className="text-xs text-[#8B877F]">Released On</p>

                <p className="font-semibold text-[#14171A]">
                  {new Date(payment.releasedAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
                </p>
              </div>
            </div>
          )}
        </div>

        <Link
          to={`/client/contractdetails/${payment.contractId}`}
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
      text-sm
      font-medium
      text-[#14171A]
      transition
      hover:bg-[#F6F4F0]
    "
        >
          View Contract
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
