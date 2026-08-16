import { motion } from "framer-motion";
import { Clock3, CheckCircle2, XCircle, Undo2 } from "lucide-react";

const cards = [
  {
    key: "pending",
    title: "Pending",
    icon: Clock3,
  },
  {
    key: "accepted",
    title: "Accepted",
    icon: CheckCircle2,
  },
  {
    key: "rejected",
    title: "Rejected",
    icon: XCircle,
  },
  {
    key: "withdrawn",
    title: "Withdrawn",
    icon: Undo2,
  },
];

export default function BidStats({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.25,
              delay: index * 0.05,
              ease: "easeOut",
            }}
            className="
    rounded-2xl
    border
    border-[#E9E5DD]
    bg-white
    p-4
  "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#8B877F]">
                  {card.title}
                </p>

                <h2 className="sm:mt-1 mt-2 text-2xl font-bold leading-none text-[#14171A] sm:text-3xl">
                  {stats?.[card.key]}
                </h2>
              </div>

              <div
                className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        bg-[#F6F4F0]
      "
              >
                <Icon size={20} className="text-[#B5754A]" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
