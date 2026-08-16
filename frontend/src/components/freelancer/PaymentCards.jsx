import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
  ReceiptText,
} from "lucide-react";
import { Link } from "react-router-dom";

const statusConfig = {
  released: {
    label: "Released",
    className: "bg-green-100 text-green-700",
    icon: CheckCircle2,
  },
  held: {
    label: "Processing",
    className: "bg-amber-100 text-amber-700",
    icon: Clock3,
  },
};

export default function PaymentCard({ payment }) {
  const status = statusConfig[payment.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <Link to={`/freelancer/contractdetails/${payment.contract_id}`}>
        <div
          className="
            group
            rounded-3xl
            border
            border-[#E9E5DD]
            bg-white
            transition-all
            duration-200
            hover:border-[#D8C8B3]
            hover:shadow-md
          "
        >
          {/* Header */}

          <div className="flex flex-col gap-4 border-b border-[#E9E5DD] p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2
                className="
                  line-clamp-2
                  text-lg
                  font-semibold
                  text-[#14171A]
                  transition-colors
                  group-hover:text-[#B5754A]
                  sm:text-xl
                "
              >
                {payment.title}
              </h2>

              <p className="mt-2 text-sm text-[#8B877F]">
                {payment.client_name}
              </p>
            </div>

            <div
              className={`
                inline-flex
                shrink-0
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

          <div className="grid gap-5 p-6 sm:grid-cols-3">
            {/* Amount */}

            <div>
              <div className="flex items-center gap-2 text-[#8B877F]">
                <IndianRupee size={17} />
                <span className="text-sm">Amount</span>
              </div>

              <p className="mt-2 text-2xl font-bold text-[#14171A]">
                ₹{Number(payment.amount).toLocaleString()}
              </p>
            </div>

            {/* Date */}

            <div>
              <div className="flex items-center gap-2 text-[#8B877F]">
                <CalendarDays size={17} />
                <span className="text-sm">
                  {payment.status === "released" ? "Released On" : "Expected"}
                </span>
              </div>

              <p className="mt-2 font-semibold text-[#14171A]">
                {payment.released_at}
              </p>
            </div>

            {/* Transaction */}

            <div>
              <div className="flex items-center gap-2 text-[#8B877F]">
                <ReceiptText size={17} />
                <span className="text-sm">Transaction ID</span>
              </div>

              <p className="mt-2 break-all font-semibold text-[#14171A]">
                {payment.transaction_id}
              </p>
            </div>
          </div>

          {/* Footer */}

          <div
            className="
    flex
    flex-col
    gap-3
    border-t
    border-[#E9E5DD]
    p-5
    sm:flex-row
    sm:items-center
    sm:justify-between
  "
          >
            <p className="text-sm text-[#8B877F]">
              {payment.status === "released"
                ? "Payment successfully released."
                : "Payment is currently being processed."}
            </p>

            <div
              className="
      flex
      justify-end
    "
            >
              <div
                className="
        inline-flex
        items-center
        gap-2
        rounded-xl
        border
        border-[#E9E5DD]
        bg-[#FCFBF9]
        px-4
        py-2.5
        font-medium
        text-[#14171A]
        transition
        hover:border-[#B5754A]
        hover:text-[#B5754A]
      "
              >
                <span>View Contract</span>

                <ArrowRight
                  size={17}
                  className="
          transition-transform
          group-hover:translate-x-1
        "
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
