import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function ConversationCard({ conversation, active, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onClick?.(conversation)}
      className={`
        w-full
        rounded-2xl
        border
        p-3
        text-left
        transition

        ${
          active
            ? "border-[#14171A] bg-[#14171A] text-white"
            : "border-[#E9E5DD] bg-white hover:border-[#D8D2C7] hover:bg-[#F9F7F3]"
        }
      `}
    >
      {/* Job */}

      <h3
        className={`font-semibold ${active ? "text-white" : "text-[#14171A]"}`}
      >
        {conversation.jobTitle}
      </h3>

      {/* Participant */}

      <p
        className={`mt-1 text-sm ${
          active ? "text-white/80" : "text-[#8B877F]"
        }`}
      >
        {conversation.otherUser}
      </p>

      {/* Footer */}

      <div className="mt-4 flex items-center justify-between">
        <div
          className={`flex items-center gap-1 text-xs ${
            active ? "text-white/70" : "text-[#8B877F]"
          }`}
        >
          <Clock size={13} />

          {conversation.lastMessageAt}
        </div>

        {conversation.unreadCount > 0 && (
          <span
            className={`
              flex
              h-6
              min-w-6
              items-center
              justify-center
              rounded-full
              px-2
              text-xs
              font-semibold

              ${active ? "bg-white text-[#14171A]" : "bg-[#14171A] text-white"}
            `}
          >
            {conversation.unreadCount}
          </span>
        )}
      </div>
    </motion.button>
  );
}
