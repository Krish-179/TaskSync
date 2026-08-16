import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export default function SecurityCard({ form, loading, onChange, onSave }) {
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
        <h2 className="flex items-center gap-2 text-xl font-semibold text-[#14171A]">
          <Lock size={20} />
          Security
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Change your account password.
        </p>
      </div>

      {/* Form */}

      <div className="mt-8 space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            Current Password
          </label>

          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) => onChange("currentPassword", e.target.value)}
            placeholder="Enter current password"
            className="
              w-full
              rounded-xl
              border
              border-[#E9E5DD]
              px-4
              py-3
              outline-none
              transition
              focus:border-[#14171A]
            "
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#14171A]">
              New Password
            </label>

            <input
              type="password"
              value={form.newPassword}
              onChange={(e) => onChange("newPassword", e.target.value)}
              placeholder="Enter new password"
              className="
                w-full
                rounded-xl
                border
                border-[#E9E5DD]
                px-4
                py-3
                outline-none
                transition
                focus:border-[#14171A]
              "
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#14171A]">
              Confirm Password
            </label>

            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => onChange("confirmPassword", e.target.value)}
              placeholder="Confirm new password"
              className="
                w-full
                rounded-xl
                border
                border-[#E9E5DD]
                px-4
                py-3
                outline-none
                transition
                focus:border-[#14171A]
              "
            />
          </div>
        </div>
      </div>

      {/* Action */}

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
          {loading ? "Updating..." : "Update Password"}
        </motion.button>
      </div>
    </motion.div>
  );
}
