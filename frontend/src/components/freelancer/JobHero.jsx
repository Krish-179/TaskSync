import { motion } from "framer-motion";
import { Clock, BriefcaseBusiness } from "lucide-react";

export default function JobHero({ job }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      {/* Title */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-[#14171A] lg:text-4xl">
            {job.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#6E7378]">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={16} />

              <span>{job.clientName}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock size={16} />

              <span>Posted {job.createdAt}</span>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <span
            className={`
    inline-flex
    items-center
    rounded-full
    px-4
    py-1.5
    text-sm
    font-semibold

    ${
      job.status === "open"
        ? "bg-green-100 text-green-700"
        : job.status === "closed"
          ? "bg-red-100 text-red-700"
          : "bg-yellow-100 text-yellow-700"
    }
  `}
          >
            {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
