import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function DashboardHeader({
  badge = "CLIENT DASHBOARD",
  title,
  description,
  actionText = "Post New Project",
  onAction,
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      {/* Left */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <span className="inline-flex rounded-full bg-[#FFF5EF] px-3 py-1 text-xs font-semibold tracking-wider text-[#B5754A] hidden sm:block">
          {badge}
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#14171A] sm:text-4xl">
          {title}
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-[#8B877F]">{description}</p>
      </motion.div>

      {/* Right */}

      <motion.button
        whileHover={{
          y: -2,
          scale: 1.02,
        }}
        whileTap={{
          scale: 0.98,
        }}
        onClick={onAction}
        className="
          inline-flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-[#14171A]
          px-6
          py-3.5
          font-semibold
          text-white
          shadow-sm
          transition
          hover:bg-[#23282E]
          sm:w-auto
        "
      >
        <Plus size={18} />

        {actionText}
      </motion.button>
    </div>
  );
}
