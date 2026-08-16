import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function AboutCard({ bio, loading, onChange, onSave }) {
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
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">About Me</h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Introduce yourself and describe your expertise to potential clients.
        </p>
      </div>

      {/* Bio */}

      <div className="mt-8">
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
          <FileText size={16} className="text-[#B5754A]" />
          Bio
        </label>

        <textarea
          rows={4}
          name="bio"
          value={bio}
          onChange={onChange}
          placeholder="Tell clients about your experience, skills, achievements, and the type of work you enjoy..."
          className="
            w-full
            resize-none
            rounded-2xl
            border
            border-[#E9E5DD]
            bg-[#FCFBF9]
            p-4
            leading-7
            outline-none
            transition
            focus:border-[#B5754A]
            focus:bg-white
          "
        />

        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-[#8B877F]">
            A detailed bio helps clients understand your expertise.
          </p>

          <span className="text-xs font-medium text-[#8B877F]">
            {bio.length}/100
          </span>
        </div>
        <div
          className="
  mt-6
  flex
  justify-end
  border-t
  border-[#E9E5DD]
  pt-5
"
        >
          <button
            onClick={onSave}
            disabled={loading}
            className="
              rounded-xl
              bg-[#14171A]
              px-5
              py-3
              font-medium
              text-white
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-[#25292D]
              hover:shadow-lg
              active:translate-y-0
              active:shadow-md
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Saving..." : "Save Bio"}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
