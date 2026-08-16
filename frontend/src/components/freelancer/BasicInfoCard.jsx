import { motion } from "framer-motion";
import { User, Mail } from "lucide-react";

export default function BasicInfoCard({ form, loading, onChange, onSave }) {
  return (
    <motion.section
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
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Basic Information
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Keep your account information up to date.
        </p>
      </div>

      {/* Form */}

      <div className="mt-8 flex-1">
        <div className="grid gap-5 md:grid-cols-2">
          {/* First Name */}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
              <User size={16} className="text-[#B5754A]" />
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={onChange}
              className="
                w-full
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#FCFBF9]
                px-4
                py-3
                outline-none
                transition
                focus:border-[#B5754A]
                focus:bg-white
              "
            />
          </div>

          {/* Last Name */}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
              <User size={16} className="text-[#B5754A]" />
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={onChange}
              className="
                w-full
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#FCFBF9]
                px-4
                py-3
                outline-none
                transition
                focus:border-[#B5754A]
                focus:bg-white
              "
            />
          </div>

          {/* Email */}

          <div className="md:col-span-2">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#14171A]">
              <Mail size={16} className="text-[#B5754A]" />
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              disabled
              className="
                w-full
                cursor-not-allowed
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#F6F4F0]
                px-4
                py-3
                text-[#6E7378]
                outline-none
              "
            />

            <p className="mt-2 text-xs text-[#8B877F]">
              Your email is used for account authentication and can't be changed
              here.
            </p>
          </div>
        </div>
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
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </motion.section>
  );
}
