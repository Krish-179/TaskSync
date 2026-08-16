import { motion } from "framer-motion";
import { Calendar, IndianRupee, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ContractStatusBadge from "./ContractStatusBadge";

export default function ContractCard({ contract }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      exit={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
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

      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="flex-1 text-lg font-semibold leading-7 text-[#14171A] sm:text-xl">
            {contract.jobTitle}
          </h2>

          <div className="flex-shrink-0">
            <ContractStatusBadge status={contract.status} />
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm text-[#8B877F]">
          <User size={16} />
          <span className="truncate">{`${contract.freelancer_first_name} ${contract.freelancer_last_name}`}</span>
        </div>
      </div>

      {/* Details */}

      {/* Details + Footer */}

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <IndianRupee size={17} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Agreed Price</p>

              <p className="font-semibold text-[#14171A]">
                ₹{Number(contract.agreed_price).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={17} className="text-[#B5754A]" />

            <div>
              <p className="text-xs text-[#8B877F]">Deadline</p>

              <p className="font-semibold text-[#14171A]">
                {contract.deadline}
              </p>
            </div>
          </div>
        </div>

        <Link
          to={`/client/contractdetails/${contract.id}`}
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
