import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";

const statusStyles = {
  open: "bg-green-100 text-green-700",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
};

const statusLabels = {
  open: "Open",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function RecentJobs({ jobs = [], onViewAll, onJobClick }) {
  return (
    <section className="flex  flex-col rounded-3xl border border-[#E9E5DD] bg-white shadow-sm">
      {/* Header */}

      <div className="flex flex-col gap-4 border-b border-[#F3F0EB] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <h2 className="text-xl font-semibold text-[#14171A]">Recent Jobs</h2>

          <p className="mt-1 text-sm text-[#8B877F]">Recently created jobs.</p>
        </div>

        <button
        onClick={onViewAll}
          className="
    group
    flex
    items-center
    gap-2
    rounded-lg
    px-2
    py-1.5
    text-sm
    font-medium
    text-[#B5754A]
    transition-colors
    hover:bg-[#F6F4F0]
  "
        >
          View All
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {/* Empty State */}

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="rounded-2xl bg-[#FFF5EF] p-4">
            <BriefcaseBusiness size={28} className="text-[#B5754A]" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-[#14171A]">
            No jobs yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[#8B877F]">
            Create your first job and start receiving proposals from
            freelancers.
          </p>
        </div>
      ) : (
        <div>
          {jobs.map((job) => (
            <motion.button
              key={job.id}
              whileHover={{
                scale: 1.005,
              }}
              transition={{
                duration: 0.15,
              }}
              whileTap={{
                scale: 0.99,
              }}
              onClick={() => onJobClick(job.id)}
              className="
                flex
                w-full
                flex-col
                gap-4
                border-b
                border-[#F3F0EB]
                px-5
                py-5
                text-left
                transition
                hover:bg-[#FCFBF9]
                last:border-b-0
                sm:flex-row
                sm:items-center
                sm:justify-between
                sm:px-7
              "
            >
              <div>
                <h3 className="font-semibold text-[#14171A]">{job.title}</h3>

                <p className="mt-2 text-sm text-[#8B877F]">
                  ₹{job.budget_min} - ₹{job.budget_max}
                </p>
              </div>

              <div className="mt-3 flex w-full items-center justify-between sm:mt-0 sm:pt-0 sm:w-auto sm:justify-start sm:gap-3">
                <span className="text-sm text-[#6E7378]">
                  {job.bid_count} Bids
                </span>

                <span
                  className={`
    rounded-full
    px-3
    py-1
    text-xs
    font-semibold
    ${statusStyles[job.status] ?? "bg-gray-100 text-gray-700"}
  `}
                >
                  {statusLabels[job.status] ?? job.status}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </section>
  );
}
