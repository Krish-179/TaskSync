import { motion } from "framer-motion";
import { Gift, ShoppingCart, Gavel, RotateCcw } from "lucide-react";

const transactionConfig = {
  signup_bonus: {
    icon: Gift,
    color: "bg-blue-100 text-blue-600",
    title: "Signup Bonus",
  },

  purchase: {
    icon: ShoppingCart,
    color: "bg-green-100 text-green-600",
    title: "Credit Purchase",
  },

  bid_deduction: {
    icon: Gavel,
    color: "bg-orange-100 text-orange-600",
    title: "Proposal Submitted",
  },

  refund: {
    icon: RotateCcw,
    color: "bg-purple-100 text-purple-600",
    title: "Credit Refund",
  },
};

export default function CreditHistoryCard({ transaction }) {
  const config =
    transactionConfig[transaction.type] || transactionConfig.purchase;

  const Icon = config.icon;

  const positive = transaction.amount > 0;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="
        flex
        items-center
        justify-between
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-5
      "
    >
      {/* Left */}

      <div className="flex items-center gap-4">
        <div
          className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            ${config.color}
          `}
        >
          <Icon size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-[#14171A]">{config.title}</h3>

          <p className="mt-1 text-sm text-[#8B877F]">
            {new Date(transaction.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Right */}

      <div className="text-right">
        <p
          className={`text-lg font-bold ${
            positive ? "text-green-600" : "text-red-500"
          }`}
        >
          {positive ? "+" : ""}
          {transaction.amount}
        </p>

        <p className="mt-1 text-xs text-[#8B877F]">Credits</p>
      </div>
    </motion.div>
  );
}
