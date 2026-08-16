import { motion } from "framer-motion";

import ConversationCard from "./ConversationCard";

export default function ConversationList({
  conversations,
  activeConversation,
  onSelect,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
      "
    >
      {/* Header */}

      <div className="border-b border-[#E9E5DD] p-5">
        <h2 className="text-xl font-semibold text-[#14171A]">Conversations</h2>

        <p className="mt-1 text-sm text-[#8B877F]">
          Active contract conversations
        </p>
      </div>

      {/* List */}

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {conversations.length ? (
          conversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
              active={activeConversation?.id === conversation.id}
              onClick={onSelect}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center">
            <div>
              <h3 className="text-lg font-semibold text-[#14171A]">
                No conversations
              </h3>

              <p className="mt-2 text-sm text-[#8B877F]">
                Conversations will appear once a contract becomes active.
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
