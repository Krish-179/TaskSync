import { useRef } from "react";
import { motion } from "framer-motion";
import { Paperclip, Send, X } from "lucide-react";
import formatFileSize from "../../helper/formatFileSize";

export default function MessageInput({
  value,
  onChange,
  onSend,
  disabled = false,
  attachedFile = null,
  onAttachedFileChange,
}) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) onAttachedFileChange?.(file);
    // Reset so selecting the same file again still fires onChange
    e.target.value = "";
  };

  const canSend = !disabled && (value.trim() || attachedFile);

  return (
    <div className="border-t border-border bg-surface p-3 sm:p-4">
      {disabled && (
        <div className="mb-4 rounded-2xl border border-border bg-bone px-4 py-3 text-sm text-textSecondary">
          This contract is no longer active. You can view previous messages, but
          new messages cannot be sent.
        </div>
      )}

      {attachedFile && (
        <div className="mb-3 flex items-center gap-3 rounded-xl border border-border bg-bone px-3 py-2">
          <Paperclip size={16} className="shrink-0 text-textSecondary" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">
              {attachedFile.name}
            </p>
            <p className="text-xs text-textSecondary">
              {formatFileSize(attachedFile.size)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAttachedFileChange?.(null)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition hover:bg-border"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileSelect}
      />

      <div className="flex items-end gap-3">
        {/* Attachment */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          disabled={disabled}
          onClick={() => fileInputRef.current?.click()}
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            border
            border-border
            bg-surface
            transition
            hover:bg-bone
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <Paperclip size={20} />
        </motion.button>

        {/* Input */}
        <textarea
          rows={1}
          style={{ lineHeight: "24px" }}
          value={value}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (canSend) onSend();
            }
          }}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            disabled ? "Messaging is disabled." : "Type your message..."
          }
          className="
  h-11
  sm:h-12
  flex-1
  resize-none
  rounded-xl
  border
  border-border
  px-4
  py-[10px]
  text-sm
  sm:text-base
  placeholder:text-sm
  sm:placeholder:text-base
  outline-none
  transition
  focus:border-ink
  disabled:cursor-not-allowed
  disabled:bg-bone
"
        />

        {/* Send */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onSend}
          disabled={!canSend}
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-ink
            text-white
            transition
            hover:bg-[#22262A]
            disabled:cursor-not-allowed
            disabled:bg-[#D6D2CB]
          "
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
}
