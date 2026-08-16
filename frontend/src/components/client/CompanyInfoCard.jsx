import { motion } from "framer-motion";
import {
  Building2,
  BriefcaseBusiness,
  Star,
  MessageSquare,
} from "lucide-react";

export default function CompanyInfoCard({
  company,
  onChange,
  loading,
  onSave,
}) {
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
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-xl font-semibold text-[#14171A]">
          Company Information
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Manage your company profile and marketplace statistics.
        </p>
      </div>

      {/* Company Name */}

      <div className="mt-8">
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
          <Building2 size={16} />
          Company Name
        </label>

        <input
          type="text"
          value={company.companyName}
          onChange={(e) => onChange("companyName", e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-[#E9E5DD]
            bg-white
            px-4
            py-3
            outline-none
            transition
            focus:border-[#14171A]
          "
        />
      </div>

      {/* Statistics */}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#F6F4F0] p-5">
          <div className="flex items-center gap-2 text-[#B5754A]">
            <BriefcaseBusiness size={18} />
            <span className="text-sm font-medium">Jobs Posted</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {company.jobsPosted}
          </p>
        </div>

        <div className="rounded-2xl bg-[#F6F4F0] p-5">
          <div className="flex items-center gap-2 text-[#B5754A]">
            <Star size={18} />

            <span className="text-sm font-medium">Rating</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {company.rating}
          </p>
        </div>

        <div className="rounded-2xl bg-[#F6F4F0] p-5">
          <div className="flex items-center gap-2 text-[#B5754A]">
            <MessageSquare size={18} />

            <span className="text-sm font-medium">Reviews</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-[#14171A]">
            {company.reviews}
          </p>
        </div>
      </div>

      {/* Save */}

      <div className="mt-8 flex justify-end">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onSave}
          disabled={loading}
          className="
            rounded-xl
            bg-[#14171A]
            px-6
            py-3
            font-medium
            text-white
            transition
            transition-all
  duration-200
  hover:-translate-y-0.5
  hover:bg-[#25292D]
  hover:shadow-lg
  active:translate-y-0
  active:shadow-md
    disabled:cursor-not-allowed
    disabled:opacity-60
          "
        >
          {loading ? "Saving..." : "Save Changes"}
        </motion.button>
      </div>
    </motion.div>
  );
}
