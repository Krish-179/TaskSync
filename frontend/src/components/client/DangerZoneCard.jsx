import { motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";

export default function DangerZoneCard({ onDelete }) {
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
        border-red-200
        bg-white
        p-6
      "
    >
      {/* Header */}

      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <TriangleAlert size={22} />
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-semibold text-[#14171A]">Danger Zone</h2>

          <p className="mt-2 leading-7 text-[#8B877F]">
            Deleting your account will permanently remove your profile,
            contracts, jobs, messages, and all associated data. This action
            cannot be undone.
          </p>
        </div>
      </div>

      {/* Button */}

      <div className="mt-8 flex justify-end">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onDelete}
          className="
            rounded-xl
            border
            border-red-500
            px-6
            py-3
            font-medium
            text-red-600
            transition
            hover:bg-red-50
          "
        >
          Delete Account
        </motion.button>
      </div>
    </motion.div>
  );
}
