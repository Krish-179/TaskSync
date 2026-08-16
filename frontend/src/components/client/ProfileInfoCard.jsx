import { motion } from "framer-motion";

export default function ProfileInfoCard({
  profile,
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
          Personal Information
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Update your personal account information.
        </p>
      </div>

      {/* Form */}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* First Name */}

        <div>
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            First Name
          </label>

          <input
            type="text"
            value={profile.firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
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

        {/* Last Name */}

        <div>
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            Last Name
          </label>

          <input
            type="text"
            value={profile.lastName}
            onChange={(e) => onChange("lastName", e.target.value)}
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

        {/* Email */}

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-[#14171A]">
            Email Address
          </label>

          <input
            type="email"
            value={profile.email}
            readOnly
            className="
      w-full
      cursor-not-allowed
      rounded-xl
      border
      border-[#E9E5DD]
      bg-[#F6F4F0]
      px-4
      py-3
      text-[#8B877F]
      outline-none
    "
          />

          <p className="mt-2 text-xs text-[#8B877F]">
            Your email address is used for login and cannot be changed.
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
