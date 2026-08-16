import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  IndianRupee,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function RecommendedJobs({ jobs, onJobClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-4 sm:p-5 lg:p-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#14171A]">
            Recommended Jobs
          </h2>

          <p className="mt-1 text-sm text-[#8B877F]">
            New opportunities matching your skills.
          </p>
        </div>

        <Link
          to="/freelancer/jobs"
          className="
    group
    inline-flex
    items-center
    gap-1
    text-sm
    font-medium
    text-[#B5754A]
    transition-all
    duration-200
    hover:gap-0.5
    hover:text-[#9E623D]
  "
        >
          <span className="hidden sm:inline">View All</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Jobs */}

      <div className="mt-6 space-y-4">
        {jobs?.map((job) => (
          <div
            key={job.id}
            onClick={() => onJobClick(job.id)}
            className="
              rounded-2xl
              border
              border-[#E9E5DD]
              p-5
              transition
              hover:bg-[#FAF9F7]
              cursor-pointer
              hover:-translate-y-1
hover:shadow-md
hover:border-[#DCCFBE]
            "
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-[#14171A]">
                  {job.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-[#8B877F]">
                  <BriefcaseBusiness size={15} />
                  {job.client}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <div className="flex items-center gap-2">
                    <IndianRupee size={16} className="text-[#B5754A]" />

                    <div>
                      <p className="text-xs text-[#8B877F]">Budget</p>

                      <p className="font-medium text-[#14171A]">
                        ₹{Number(job.budget_min).toLocaleString()}
                        {" - "}₹{Number(job.budget_max).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-[#B5754A]" />

                    <div>
                      <p className="text-xs text-[#8B877F]">Deadline</p>

                      <p className="font-medium text-[#14171A]">
                        {job.deadline}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Link
                  to={`/freelancer/jobdetails/${job.id}`}
                  className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-[#14171A]
                  transition
                  transition-colors
hover:border-[#14171A]
                "
                >
                  View Job
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
