import { motion } from "framer-motion";
import { IndianRupee, Calendar, FolderOpen, Users } from "lucide-react";

export default function JobOverview({ job }) {
  const items = [
    {
      icon: IndianRupee,
      label: "Budget",
      value: `₹${Number(job.budgetMin).toLocaleString()} - ₹${Number(
        job.budgetMax,
      ).toLocaleString()}`,
    },
    {
      icon: Calendar,
      label: "Deadline",
      value: job.deadline,
    },
    {
      icon: FolderOpen,
      label: "Category",
      value: job.category,
    },
    {
      icon: Users,
      label: "Proposals",
      value: job.bidCount,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
      "
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`
                flex
                items-center
                gap-4
                p-5
                sm:p-6

                ${
                  index !== items.length - 1
                    ? "border-b border-[#E9E5DD] xl:border-b-0 xl:border-r"
                    : ""
                }

                ${index === 1 ? "sm:border-b-0 xl:border-r" : ""}

                ${
                  index === 2
                    ? "sm:border-t sm:border-[#E9E5DD] xl:border-t-0"
                    : ""
                }
              `}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6F4F0]">
                <Icon size={20} className="text-[#B5754A]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-[#8B877F]">
                  {item.label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-[#14171A] sm:text-base">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
