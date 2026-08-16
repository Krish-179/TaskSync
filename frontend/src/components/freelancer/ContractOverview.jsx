import { motion } from "framer-motion";
import { FileText, Clock3, CircleCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    key: "active",
    label: "Active",
    icon: FileText,
    color: "text-[#B5754A]",
  },
  {
    key: "delivered",
    label: "Delivered",
    icon: Clock3,
    color: "text-blue-600",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CircleCheck,
    color: "text-green-600",
  },
];

export default function ContractOverview({ contracts }) {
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
        p-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#14171A]">
            Contract Overview
          </h2>

          <p className="mt-1 text-sm text-[#8B877F]">
            Your current contract progress.
          </p>
        </div>

        <Link
          to="/freelancer/contracts"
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
          <span className="hidden sm:inline">
        View All
    </span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Stats */}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats?.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.key}
              className="
                rounded-2xl
                bg-[#F6F4F0]
                p-5
                text-center
              "
            >
              <div className="flex justify-center">
                <Icon size={22} className={item.color} />
              </div>

              <p className="mt-3 text-3xl font-bold text-[#14171A]">
                {contracts?.[item.key]}
              </p>

              <p className="mt-1 text-sm text-[#8B877F]">{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Footer */}

      <div className="mt-8 flex justify-end">
        <Link
          to="/freelancer/contracts"
          className="
            inline-flex
            items-center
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
          Manage Contracts
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
