import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { useRef } from "react";

export default function ProfileHeader({ user, loading, onAvatarChange }) {
  const fileInputRef = useRef(null);
  const initials = user.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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
        sm:p-8
      "
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        {/* Avatar */}

        <div className="relative">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#14171A] text-3xl font-bold text-white sm:h-32 sm:w-32">
              {initials}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                onAvatarChange(file);
              }

              e.target.value = "";
            }}
          />

          <button
            disabled={loading}
            onClick={() => fileInputRef.current?.click()}
            className="
              absolute
              bottom-1
              right-1
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white
              bg-[#14171A]
              text-white
              transition
              hover:bg-[#2A2E33]
            "
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#14171A] border-t-white" />
            ) : (
              <Camera size={18} />
            )}
          </button>
        </div>

        {/* Details */}

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <h1 className="truncate text-3xl font-bold text-[#14171A]">
            {user.name}
          </h1>

          <p className="mt-2 truncate text-[#8B877F]">{user.email}</p>
        </div>
      </div>
    </motion.div>
  );
}
