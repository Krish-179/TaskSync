import { motion } from "framer-motion";
import { Wallet, ShieldCheck, Banknote, RotateCcw } from "lucide-react";

const cards = [
  {
    key: "total",
    label: "Total Escrow",
    icon: Wallet,
  },
  {
    key: "held",
    label: "Held",
    icon: ShieldCheck,
  },
  {
    key: "released",
    label: "Released",
    icon: Banknote,
  },
  {
    key: "refunded",
    label: "Refunded",
    icon: RotateCcw,
  },
];

export default function PaymentSummary({ summary }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.key}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.05,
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
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-[#F6F4F0] p-3">
                <Icon size={22} className="text-[#B5754A]" />
              </div>

              <p className="text-xs font-medium uppercase tracking-wider text-[#8B877F]">
                {card.label}
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold text-[#14171A]">
              ₹{Number(summary[card.key] ?? 0).toLocaleString()}
            </h2>
          </motion.div>
        );
      })}
    </div>
  );
}