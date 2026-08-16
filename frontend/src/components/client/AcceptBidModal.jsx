import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Calendar, IndianRupee, Loader2, X } from "lucide-react";
import { useEffect } from "react";

export default function AcceptBidModal({
  open,
  bid,
  loading,
  onClose,
  onConfirm,
}) {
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
      {open && bid && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOverlayClick}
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
            <div className="w-full max-w-lg rounded-3xl bg-white shadow-xl">
              {/* Header */}

              <div className="flex items-center justify-between border-b border-[#E9E5DD] p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-green-100 p-3">
                    <AlertTriangle size={22} className="text-green-600" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#14171A]">
                      Accept Proposal
                    </h2>

                    <p className="mt-1 text-sm text-[#8B877F]">
                      Review before continuing.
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

              <div className="space-y-6 p-6">
                <div className="rounded-2xl bg-[#F6F4F0] p-5">
                  <h3 className="text-lg font-semibold text-[#14171A]">
                    {bid.freelancer.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <IndianRupee size={18} className="text-[#B5754A]" />

                      <span className="font-semibold">
                        ₹{Number(bid.price).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[#6E7378]">
                      <Calendar size={17} />
                      {bid.days_left} Days Left
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-[#14171A]">
                    What happens next?
                  </h3>

                  <ul className="mt-4 space-y-3 text-sm text-[#6E7378]">
                    <li>• This contract will be created and marked funded.</li>
                    <li>• The freelancer can begin work immediately.</li>
                    <li>• Other proposals on this job will be rejected.</li>
                    <li>• A chat will open between you and the freelancer.</li>
                  </ul>
                </div>
              </div>

              {/* Footer */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-6 sm:flex-row sm:justify-end">
                <button
                  onClick={handleClose}
                  disabled={loading}
                  className="
                    rounded-xl
                    border
                    border-[#E9E5DD]
                    px-6
                    py-3
                    font-medium
                    transition
                    hover:bg-[#F6F4F0]
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={() => onConfirm?.(bid)}
                  disabled={loading}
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
                    hover:bg-[#22262A]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Accepting...
                    </>
                  ) : (
                    "Accept & Continue"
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
