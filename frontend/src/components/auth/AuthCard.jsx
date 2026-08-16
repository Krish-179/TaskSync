import { motion } from "framer-motion";

export default function AuthCard({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`
        w-full
        max-w-xl
        rounded-[32px]
        border
        border-[#E9E5DD]
        bg-white
        p-10
        shadow-[0_25px_70px_rgba(0,0,0,.06)]
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
