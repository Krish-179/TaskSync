import { motion } from "framer-motion";
import { Wallet, Clock3, TrendingUp } from "lucide-react";

const cards = [
  {
    key: "total",
    title: "Total Earnings",
    icon: Wallet,
    prefix: "₹",
  },
  {
    key: "processing",
    title: "Pending Release",
    icon: Clock3,
    prefix: "₹",
  },
  {
    key: "month",
    title: "This Month",
    icon: TrendingUp,
    prefix: "₹",
  },
];

export default function PaymentSummary({ stats }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.25,
              delay: index * 0.05,
            }}
            className="
              rounded-3xl
              border
              border-[#E9E5DD]
              bg-white
              p-5
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#8B877F]">
                  {card.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-[#14171A]">
                  {card.prefix}
                  {Number(stats?.[card.key]).toLocaleString()}
                </h2>
              </div>

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#F6F4F0]
                "
              >
                <Icon size={22} className="text-[#B5754A]" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
