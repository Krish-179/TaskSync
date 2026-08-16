import { motion } from "framer-motion";
import { IndianRupee, CalendarDays, Clock3, FileText } from "lucide-react";

const statusConfig = {
  active: {
    label: "Active",
    className: "text-green-700 bg-green-100",
  },
  review: {
    label: "Awaiting Review",
    className: "text-amber-700 bg-amber-100",
  },
  completed: {
    label: "Completed",
    className: "text-blue-700 bg-blue-100",
  },
  cancelled: {
    label: "Cancelled",
    className: "text-gray-700 bg-gray-100",
  },
};

const cards = [
  {
    key: "value",
    title: "Contract Value",
    icon: IndianRupee,
  },
  {
    key: "submissions",
    title: "Submissions",
    icon: FileText,
  },
  {
    key: "started",
    title: "Started",
    icon: CalendarDays,
  },
  {
    key: "deadline",
    title: "Deadline",
    icon: Clock3,
  },
];

export default function ContractInfo({ contract, submissions = [] }) {
  const getValue = (key) => {
    switch (key) {
      case "value":
        return `₹${Number(contract.value).toLocaleString()}`;

      case "submissions":
        return submissions.length;

      case "started":
        return new Date(contract.created_at).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

      case "deadline":
        return new Date(contract.deadline).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

      default:
        return "-";
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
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

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Contract Overview
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Quick snapshot of the current contract.
        </p>
      </div>

      {/* Grid */}

      <div className="mt-8 grid grid-cols-2 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.key}
              className="
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-[#FCFBF9]
          p-4
          transition
          hover:border-[#D8C8B3]
        "
            >
              <div
                className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-white
          "
              >
                <Icon size={18} className="text-[#B5754A]" />
              </div>

              <p className="mt-5 text-xs uppercase tracking-wider text-[#8B877F]">
                {card.title}
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#14171A]">
                {getValue(card.key)}
              </h3>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
