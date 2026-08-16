import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, X } from "lucide-react";
import { requestRevision } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";

export default function RequestRevisionModal({
  open,
  submission,
  onClose,
  onConfirm,
  contractId,
}) {
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    if (!open) {
      setMessage("");
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && submission && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[71] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg rounded-3xl bg-white shadow-xl">
              {/* Header */}

              <div className="flex items-center justify-between border-b border-[#E9E5DD] p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-amber-100 p-3">
                    <RotateCcw size={22} className="text-amber-700" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      Request Revision
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      Tell the freelancer what needs to be changed.
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="rounded-xl p-2 transition hover:bg-[#F6F4F0]"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}

              <div className="space-y-5 p-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#14171A]">
                    Revision Instructions
                  </label>

                  <textarea
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what should be improved..."
                    className="
                      w-full
                      resize-none
                      rounded-2xl
                      border
                      border-[#E9E5DD]
                      px-4
                      py-3
                      outline-none
                      focus:border-[#14171A]
                    "
                  />
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm text-amber-700">
                    The submission will remain attached to the contract, but the
                    freelancer will be asked to upload a revised version.
                  </p>
                </div>
              </div>

              {/* Footer */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                <button
                  onClick={onClose}
                  className="rounded-xl border border-[#E9E5DD] px-6 py-3 font-medium hover:bg-[#F6F4F0]"
                >
                  Cancel
                </button>

                <button
                  disabled={!message.trim() || submitting}
                  onClick={async () => {
                    try {
                      setSubmitting(true);

                      await requestRevision(contractId, {
                        revision_feedback: message.trim(),
                      });

                      showToast(
                        "success",
                        "Revision Requested",
                        "The freelancer has been notified to submit a revised version.",
                      );

                      onConfirm?.();
                      onClose();
                    } catch (error) {
                      const { title, message } = getErrorMessage(error);
                      showToast("error", title, message);
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="
    rounded-xl
    bg-[#14171A]
    px-6
    py-3
    font-medium
    text-white
    transition
    hover:bg-[#22262A]
    disabled:cursor-not-allowed
    disabled:opacity-50
  "
                >
                  {submitting ? "Requesting..." : "Request Revision"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
