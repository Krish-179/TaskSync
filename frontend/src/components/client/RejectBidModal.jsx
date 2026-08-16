import { AnimatePresence, motion } from "framer-motion";
import { X, CircleX } from "lucide-react";
import { useEffect,useState } from "react";
import { rejectBid } from "../../services/auth";
import getErrorMessage from "../../helper/getErrorMessage";
import { useToast } from "../../context/ToastContext";

export default function RejectBidModal({ open, bid, onClose, onConfirm }) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && bid && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[71] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md rounded-3xl bg-white shadow-xl">
              {/* Header */}

              <div className="flex items-center justify-between border-b border-[#E9E5DD] p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-red-100 p-3">
                    <CircleX size={22} className="text-red-600" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      Reject Proposal
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      This proposal will no longer be considered.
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
                <div className="rounded-2xl bg-[#F6F4F0] p-5">
                  <p className="text-lg font-semibold text-[#14171A]">
                    {bid.freelancer.name}
                  </p>

                  <p className="mt-2 text-sm text-[#6E7378]">
                    ₹{Number(bid.price).toLocaleString()} • {bid.days_left} Days
                    Left
                  </p>
                </div>

                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                  <p className="text-sm leading-7 text-red-700">
                    Once rejected, this proposal cannot be accepted unless the
                    freelancer submits a new proposal.
                  </p>
                </div>
              </div>

              {/* Footer */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                <button
                  onClick={onClose}
                  className="
                    rounded-xl
                    border
                    border-[#E9E5DD]
                    px-6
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
                  onClick={async () => {
                    try {
                      setLoading(true);

                      await rejectBid(bid.id);

                      showToast(
                        "success",
                        "Proposal Rejected",
                        "The proposal has been rejected successfully.",
                      );
                      onConfirm?.()
                    } catch (error) {
                      const { title, message } = getErrorMessage(error);
                      showToast("error", title, message);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="
                    rounded-xl
                    bg-red-600
                    px-6
                    py-3
                    font-medium
                    text-white
                    transition
                    hover:bg-red-700
                  "
                >
                  {loading ? "Rejecting..." : "Reject Proposal"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
