import { motion } from "framer-motion";
import { CheckCheck, Paperclip } from "lucide-react";
import formatFileSize from "../../helper/formatFileSize";

export default function MessageBubble({ message, isOwn, onAttachmentClick }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 8,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
      className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`
          max-w-[85%]
          rounded-3xl
          px-5
          py-4

          ${
            isOwn
              ? "rounded-br-lg bg-ink text-white"
              : "rounded-bl-lg border border-border bg-surface text-ink"
          }
        `}
      >
        {/* Attachments */}

        {message.attachments?.length > 0 && (
          <div className="space-y-2">
            {message.attachments.map((file) => (
              <button
                key={file.id}
                onClick={() => onAttachmentClick?.(file)}
                className={`
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-3
                  py-3
                  text-left
                  transition

                  ${
                    isOwn
                      ? "bg-white/10 hover:bg-white/15"
                      : "bg-bone hover:bg-[#EEE9E0]"
                  }
                `}
              >
                <Paperclip size={16} />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {file.filename}
                  </p>

                  <p
                    className={`text-xs ${
                      isOwn ? "text-white/70" : "text-textSecondary"
                    }`}
                  >
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Message */}

        {message.text && (
          <p className="whitespace-pre-wrap mt-3 leading-7">{message.text}</p>
        )}

        {/* Footer */}

        <div
          className={`
            mt-3
            flex
            items-center
            justify-end
            gap-1
            text-xs

            ${isOwn ? "text-white/70" : "text-textSecondary"}
          `}
        >
          <span>
            {new Date(message.createdAt).toLocaleTimeString("en-GB", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>

          {isOwn && (
            <CheckCheck
              size={14}
              className={message.isRead ? "text-copper" : "text-white/60"}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
