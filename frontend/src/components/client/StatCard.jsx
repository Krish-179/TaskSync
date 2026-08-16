import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function StatCard({ title, value, icon: Icon, onClick }) {
  return (
    <motion.button
      whileHover={{
        y: -6,
        scale: 1.015,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      whileTap={{
        scale: 0.98,
      }}
      onClick={onClick}
      className="
        group
        w-full
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
        text-left
        shadow-sm
        transition-all
        hover:border-[#D4B49C]
        hover:shadow-xl
      "
    >
      {/* Top */}

      <div className="flex items-center justify-between">
        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.1,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
          }}
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-[#FFF5EF]
          "
        >
          <Icon size={22} className="text-[#B5754A]" />
        </motion.div>

        <ChevronRight
          size={18}
          className="
            text-[#C6C1B8]
            transition-transform
            group-hover:translate-x-1
          "
        />
      </div>

      {/* Content */}

      <div className="mt-8">
        <h3 className="text-sm font-medium text-[#8B877F]">{title}</h3>

        <p className="mt-2 text-4xl font-bold tracking-tight text-[#14171A]">
          {value}
        </p>
      </div>
    </motion.button>
  );
}
