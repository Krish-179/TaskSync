import { motion } from "framer-motion";
import PasswordInput from "../auth/PasswordInput";

export default function PasswordCard({
  values,
  loading,
  onChange,
  onSubmit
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
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Change Password
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Update your account password to keep your account secure.
        </p>
      </div>

      {/* Form */}

      <div className="mt-8 space-y-5">
        <PasswordInput
          label="Current Password"
          name="current"
          value={values.current}
          onChange={onChange}
          placeholder="Enter your current password"
        />

        <PasswordInput
          label="New Password"
          name="new"
          value={values.new}
          onChange={onChange}
          placeholder="Enter your new password"
        />

        <PasswordInput
          label="Confirm Password"
          name="confirm"
          value={values.confirm}
          onChange={onChange}
          placeholder="Re-enter your new password"
        />

        <p className="text-xs text-[#8B877F]">
          Password must be at least 8 characters long.
        </p>
      </div>

      {/* Footer */}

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
          onClick={onSubmit}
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
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </motion.section>
  );
}
