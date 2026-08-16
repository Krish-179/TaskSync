import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Upload,
  X,
  FileText,
  Send,
  ImageIcon,
  Video,
  Archive,
  File,
} from "lucide-react";

export default function SubmitWorkModal({
  open,
  submission = null,
  loading,
  onClose,
  onSubmit,
}) {
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [deletedFileIds, setDeletedFileIds] = useState([]);

  const getFileIcon = (name = "") => {
    const ext = name.split(".").pop()?.toLowerCase();

    if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
      return <ImageIcon size={18} />;

    if (["mp4", "mov", "avi", "webm"].includes(ext)) return <Video size={18} />;

    if (["zip", "rar", "7z"].includes(ext)) return <Archive size={18} />;

    if (["pdf", "doc", "docx", "txt"].includes(ext))
      return <FileText size={18} />;

    return <File size={18} />;
  };
  const getFileName = (file) =>
    file.name || file.original_filename || "Untitled file";

  useEffect(() => {
    if (!open) {
      setMessage("");
      setFiles([]);
      setDeletedFileIds([]);
      return;
    }

    if (submission) {
      setMessage(submission.note || "");
      setFiles(submission.files || []);
      setDeletedFileIds([]);
    } else {
      setMessage("");
      setFiles([]);
      setDeletedFileIds([]);
    }
  }, [open, submission]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files);

    setFiles((prev) => [...prev, ...selected]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    onSubmit({
      id: submission?.id,
      message,
      files,
      deletedFileIds,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            transition={{
              duration: 0.2,
            }}
            className="
              fixed
              z-50
              w-[95%]
              max-h-[90dvh]
              max-w-2xl
              -translate-x-1/2
              -translate-y-1/2
              overflow-hidden
              rounded-3xl
              bg-white
              shadow-2xl
              flex
              flex-col
            "
          >
            {/* Header */}

            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-[#E9E5DD]
                p-6
              "
            >
              <div>
                <h2 className="text-2xl font-semibold text-[#14171A]">
                  Submit Work
                </h2>

                <p className="mt-1 text-sm text-[#8B877F]">
                  Send your completed work for client review.
                </p>
              </div>

              <button
                disabled={loading}
                onClick={onClose}
                className="
                  rounded-xl
                  p-2
                  transition
                  hover:bg-[#F6F4F0]
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}

            <div
              className="
                max-h-[80dvh]
                space-y-6
                overflow-y-auto
                p-6
              "
            >
              {/* Message */}

              <div>
                <label className="text-sm font-medium text-[#14171A]">
                  Message
                </label>

                <textarea
                  rows={4}
                  disabled={loading}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what you've completed, mention anything the client should know..."
                  className="
                    mt-2
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-[#E9E5DD]
                    p-4
                    outline-none
                    transition
                    focus:border-[#B5754A]
                  "
                />
              </div>

              {/* Upload */}

              <div>
                <label className="text-sm font-medium text-[#14171A]">
                  Attachments
                </label>

                <label
                  className="
                    mt-3
                    flex
                    cursor-pointer
                    flex-col
                    items-center
                    justify-center
                    rounded-2xl
                    border-2
                    border-dashed
                    border-[#D9D3C8]
                    py-5 px-6
                    transition
                    hover:border-[#B5754A]
                  "
                >
                  <Upload size={32} className="text-[#B5754A]" />

                  <p className="mt-3 font-medium text-[#14171A]">
                    Upload Files
                  </p>

                  <p className="mt-1 text-sm text-[#8B877F]">
                    Click to browse your files
                  </p>

                  <input
                    type="file"
                    disabled={loading}
                    multiple
                    hidden
                    onChange={handleFiles}
                  />
                </label>
              </div>

              {/* Files */}

              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="
                            flex
                            items-center
                            justify-between
                            rounded-xl
                            border
                            border-[#E9E5DD]
                            bg-[#FCFBF9]
                            px-4
                            py-3
                          "
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {getFileIcon(getFileName(file))}

                        <span className="truncate text-sm text-[#14171A]">
                          {getFileName(file)}
                        </span>
                      </div>

                      <button
                        disabled={loading}
                        onClick={() => {
                          const removed = files[index];

                          if (removed.id) {
                            setDeletedFileIds((prev) => [...prev, removed.id]);
                          }

                          setFiles((prev) =>
                            prev.filter((_, i) => i !== index),
                          );
                        }}
                        className="
                              rounded-lg
                              p-1.5
                              text-red-500
                              transition
                              hover:bg-red-50
                            "
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}

            <div
              className="
                flex
                flex-col-reverse
                gap-3
                border-t
                border-[#E9E5DD]
                p-6
                sm:flex-row
                sm:justify-end
              "
            >
              <button
                disabled={loading}
                onClick={onClose}
                className="
                  rounded-xl
                  border
                  border-[#E9E5DD]
                  px-5
                  py-3
                  font-medium
                  transition
                  hover:bg-[#F6F4F0]
                "
              >
                Cancel
              </button>

              <button
                disabled={loading}
                onClick={handleSubmit}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#14171A]
                  px-6
                  py-3
                  font-medium
                  text-white
                  transition
                  hover:bg-[#25292D]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <Send size={18} />
                {loading
                  ? submission
                    ? "Saving..."
                    : "Submitting..."
                  : submission
                    ? "Save Changes"
                    : "Submit Work"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
