import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function DescriptionCard({
  title = "Description",
  subtitle,
  description,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-7
      "
    >
      {/* Header */}

      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-2xl
            bg-[#F6F4F0]
          "
        >
          <FileText size={20} className="text-[#B5754A]" />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#14171A]">{title}</h2>

          {subtitle && <p className="text-sm text-[#8B877F]">{subtitle}</p>}
        </div>
      </div>

      <div className="my-7 h-px bg-[#E9E5DD]" />

      <div className="space-y-6">
        {description
          ?.split("\n")
          .filter((paragraph) => paragraph.trim() !== "")
          .map((paragraph, index) => (
            <p
              key={index}
              className="
                text-[15px]
                leading-8
                text-[#555555]
              "
            >
              {paragraph}
            </p>
          ))}
      </div>
    </motion.section>
  );
}
