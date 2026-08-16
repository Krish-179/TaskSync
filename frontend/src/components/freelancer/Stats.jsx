import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  FileText,
  IndianRupee,
  Star,
  Gavel,
} from "lucide-react";

const cards = [
  {
    key: "open_bids",
    title: "Open Bids",
    icon: Gavel,
  },
  {
    key: "active_contracts",
    title: "Active Contracts",
    icon: FileText,
  },
  {
    key: "earnings",
    title: "Total Earnings",
    icon: IndianRupee,
  },
  {
    key: "rating",
    title: "Rating",
    icon: Star,
  },
];

export default function FreelancerStats({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.key}
            initial={{
              opacity: 0,
              y: 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.25,
              delay: index * 0.05,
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
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-[#F6F4F0] p-3">
                <Icon size={22} className="text-[#B5754A]" />
              </div>

              <p className="text-xs font-medium uppercase tracking-wider text-[#8B877F]">
                {card.title}
              </p>
            </div>

            <h2 className="mt-6 break-all text-2xl font-bold text-[#14171A] sm:text-3xl">
              {card.key === "earnings"
                ? `₹${Number(stats?.[card.key]).toLocaleString()}`
                : stats?.[card.key]}
            </h2>
          </motion.div>
        );
      })}
    </div>
  );
}
