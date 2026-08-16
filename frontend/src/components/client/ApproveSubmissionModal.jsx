import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, X } from "lucide-react";

export default function ApproveSubmissionModal({
  open,
  submission,
  loading,
  onClose,
  onConfirm,
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleOverlayClick = () => {
    if (loading) return;
    onClose();
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
  };

  return (
    <AnimatePresence>
      {open && submission && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOverlayClick}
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
                  <div className="rounded-2xl bg-green-100 p-3">
                    <CheckCircle2 size={22} className="text-green-600" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      Approve Submission
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      This will complete the contract.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  disabled={loading}
                  className="rounded-xl p-2 transition hover:bg-[#F6F4F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}

              <div className="space-y-5 p-6">
                <div className="rounded-2xl bg-[#F6F4F0] p-5">
                  <p className="font-semibold text-[#14171A]">Submission</p>

                  <p className="mt-2 text-[#6E7378]">{submission.note}</p>
                </div>

                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                  <ul className="space-y-2 text-sm text-green-700">
                    <li>• Contract will be marked as completed.</li>
                    <li>• Payment will be released immediately.</li>
                    <li>• Freelancer will be notified.</li>
                  </ul>
                </div>
              </div>

              {/* Footer */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                <button
                  onClick={handleClose}
                  disabled={loading}
                  className="rounded-xl border border-[#E9E5DD] px-6 py-3 font-medium hover:bg-[#F6F4F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Cancel
                </button>

                <button
                  onClick={() => onConfirm?.(submission)}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#14171A] px-6 py-3 font-medium text-white hover:bg-[#22262A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Approving...
                    </>
                  ) : (
                    "Approve Submission"
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
