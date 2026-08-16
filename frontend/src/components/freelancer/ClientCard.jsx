import { motion } from "framer-motion";
import {
  Building2,
  BriefcaseBusiness,
  Star,
  BadgeCheck,
  CheckCircle2,
  Timer,
} from "lucide-react";

export default function ClientCard({ client }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        flex
        h-full
        flex-col
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-7
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          About the Client
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Information about the client posting this project.
        </p>
      </div>

      {/* Company */}

      <div className="mt-8 flex items-center gap-4">
        <div
          className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-[#F6F4F0]
          "
        >
          <Building2 size={28} className="text-[#B5754A]" />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold text-[#14171A]">
            {client.company_name}
          </h3>

          <div className="mt-1 flex items-center gap-2 text-sm text-[#22A06B]">
            <BadgeCheck size={16} />
            <span>Verified Client</span>
          </div>
        </div>
      </div>

      {/* Stats */}

      <div className="mt-8 space-y-4">
        {/* Reviews */}

        <div
          className="
            flex
            min-h-[110px]
            flex-col
            justify-center
            rounded-2xl
            bg-[#F6F4F0]
            p-6
          "
        >
          <div className="flex items-center gap-2">
            <Star size={18} className="text-[#B5754A]" />

            <span className="text-sm font-medium text-[#14171A]">Reviews</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {client.rating}
          </p>

          <p className="mt-1 text-sm text-[#8B877F]">
            {client.rating_count} Reviews
          </p>
        </div>

        {/* Jobs Posted */}

        <div
          className="
            flex
            min-h-[110px]
            flex-col
            justify-center
            rounded-2xl
            bg-[#F6F4F0]
            p-6
          "
        >
          <div className="flex items-center gap-2">
            <BriefcaseBusiness size={18} className="text-[#B5754A]" />

            <span className="text-sm font-medium text-[#14171A]">
              Jobs Posted
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {client.jobs_posted}
          </p>

          <p className="mt-1 text-sm text-[#8B877F]">Projects Published</p>
        </div>

        {/* Response Time */}

        <div
          className="
    flex
    min-h-[110px]
    flex-col
    justify-center
    rounded-2xl
    bg-[#F6F4F0]
    p-6
  "
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[#B5754A]" />

            <span className="text-sm font-medium text-[#14171A]">
              Completed Contracts
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {client.completed_contracts}
          </p>

          <p className="mt-1 text-sm text-[#8B877F]">Successfully Completed</p>
        </div>
      </div>
    </motion.div>
  );
}
