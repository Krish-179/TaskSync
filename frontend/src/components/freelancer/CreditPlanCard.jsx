import { motion } from "framer-motion";
import { Star, Loader2 } from "lucide-react";

export default function CreditPlanCard({ pkg, onBuy, loading }) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.2,
      }}
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        bg-white
        p-6
        transition

        ${pkg.popular ? "border-[#B5754A] shadow-lg" : "border-[#E9E5DD]"}
      `}
    >
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-[#14171A]">
            {pkg.credits}
            <span className="ml-2 text-lg font-medium text-[#8B877F]">
              Credits
            </span>
          </h2>
        </div>

        {pkg.popular ? (
          <div
            className="
        inline-flex
        items-center
        gap-1
        rounded-full
        bg-[#B5754A]
        px-3
        py-1
        text-xs
        font-medium
        text-white
      "
          >
            <Star size={13} fill="currentColor" />
            Most Popular
          </div>
        ) : (
          <span className="text-sm font-medium text-[#8B877F]">
            ₹{(pkg.price / pkg.credits).toFixed(1)}
            <span className="text-xs">/credit</span>
          </span>
        )}
      </div>

      <div className="mt-5">
        <span className="text-4xl font-bold text-[#14171A]">₹{pkg.price}</span>
      </div>

      <p className="mt-3 text-sm leading-6 text-[#6E7378]">{pkg.description}</p>

      <button
        onClick={() => onBuy(pkg)}
        disabled={loading}
        className={`
          mt-6
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          py-3
          font-medium
          transition
          disabled:cursor-not-allowed
          disabled:opacity-60

          ${
            pkg.popular
              ? "bg-[#B5754A] text-white hover:bg-[#9E633F]"
              : "bg-[#14171A] text-white hover:bg-[#25292D]"
          }
        `}
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Buying...
          </>
        ) : (
          "Buy Credits"
        )}
      </button>
    </motion.div>
  );
}
