import { motion } from "framer-motion";
import { useRef } from "react";
import { Camera, Star, BriefcaseBusiness } from "lucide-react";

export default function ProfileHeader({
  user,
  loading,
  profile,
  onChangeAvatar,
}) {
  const fileInputRef = useRef(null);
  const initials = `${user.firstName?.[0] ?? ""}${
    user.lastName?.[0] ?? ""
  }`.toUpperCase();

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
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        {/* Avatar */}

        <div className="relative shrink-0">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={`${user.firstName} ${user.lastName}`}
              className="
                h-28
                w-28
                rounded-full
                object-cover
                ring-4
                ring-[#F6F4F0]
              "
            />
          ) : (
            <div
              className="
                flex
                h-28
                w-28
                items-center
                justify-center
                rounded-full
                bg-[#14171A]
                text-3xl
                font-bold
                text-white
              "
            >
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
                onChangeAvatar(file);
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
            border-[#6E7378]
            bg-[#E9E5DD]
            text-[#14171A]
            shadow-md
            transition
            hover:bg-[#F6F4F0]
            "
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#14171A] border-t-transparent" />
            ) : (
              <Camera size={18} />
            )}
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}

          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold text-[#14171A]">
              {user.firstName} {user.lastName}
            </h1>

            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <div
                className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-[#F6F4F0]
          px-4
          py-2
        "
              >
                <Star size={16} className="fill-[#F5A524] text-[#F5A524]" />

                <span className="font-semibold text-[#14171A]">
                  {profile.rating_avg}
                </span>

                <span className="text-[#8B877F]">
                  ({profile.rating_count} Reviews)
                </span>
              </div>

              <div
                className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-[#F6F4F0]
          px-4
          py-2
        "
              >
                <BriefcaseBusiness size={16} className="text-[#B5754A]" />

                <span className="font-semibold text-[#14171A]">
                  {profile.completed_jobs_count}
                </span>

                <span className="text-[#8B877F]">Completed Jobs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
