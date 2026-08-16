import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AuthButton({
  children,
  loading = false,
  type = "submit",
  className = "",
}) {
  return (
    <motion.button
      whileHover={{
        y: -2,
        scale: 1.01,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
      }}
      type={type}
      disabled={loading}
      className={`
        w-full
        h-14
        rounded-2xl
        bg-[#14171A]
        text-white
        font-semibold
        flex
        items-center
        justify-center
        gap-2
        hover:bg-[#23282E]
        disabled:opacity-60
        disabled:cursor-not-allowed
        transition
        ${className}
      `}
    >
      {loading ? (
        <>
          <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
          Please wait...
        </>
      ) : (
        <>
          {children}
          <ArrowRight size={18} />
        </>
      )}
    </motion.button>
  );
}
