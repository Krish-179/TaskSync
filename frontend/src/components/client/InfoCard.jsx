import { motion } from "framer-motion";

export default function InfoCard({ title, children, className = "" }) {
  return (
    <motion.section
      whileHover={{ y: -2 }}
      transition={{
        duration: 0.18,
      }}
      className={`
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
        shadow-sm
        transition-all
        hover:border-[#DDD5CB]
        hover:shadow-md
        ${className}
      `}
    >
      <h2 className="mb-5 text-lg font-semibold text-[#14171A]">{title}</h2>

      {children}
    </motion.section>
  );
}
