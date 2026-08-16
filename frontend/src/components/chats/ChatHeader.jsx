import { motion } from "framer-motion";
import { ArrowLeft, Circle, BriefcaseBusiness } from "lucide-react";

export default function ChatHeader({ conversation, showBack = false, onBack }) {
  if (!conversation) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        flex
        items-center
        justify-between
        border-b
        border-[#E9E5DD]
        bg-white
        px-3
        py-3
        sm:px-4
        lg:px-5
        lg:py-4
      "
    >
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        {showBack && (
          <button
            onClick={onBack}
            className="
              rounded-xl
              p-1.5
              transition
              hover:bg-[#F6F4F0]
              lg:hidden
            "
          >
            <ArrowLeft size={18} />
          </button>
        )}

        {conversation.avatar ? (
          <img
            src={conversation.avatar}
            alt={conversation.otherUser}
            className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11 lg:h-12 lg:w-12"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14171A] text-sm font-semibold text-white sm:h-11 sm:w-11 lg:h-12 lg:w-12">
            {conversation.otherUser
              .split(" ")
              .map((x) => x[0])
              .join("")
              .slice(0, 2)}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold text-[#14171A] sm:text-lg">
            {conversation.otherUser}
          </h2>

          <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-[#8B877F] sm:gap-2 sm:text-sm">
            <BriefcaseBusiness size={14} className="flex-shrink-0" />

            <span className="truncate">{conversation.jobTitle}</span>

            <Circle
              size={8}
              className="hidden fill-green-500 text-green-500 sm:block"
            />

            <span className="hidden whitespace-nowrap sm:inline">
              {conversation.contractStatus.charAt(0).toUpperCase() +
                conversation.contractStatus.slice(1)}{" "}
              Contract
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
