import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useEffect } from "react";

export default function WithdrawProposalModal({ open, onClose, onWithdraw }) {
  useEffect(() => {
    if (!open) return;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open]);
  if (!open) return null;

  const handleWithdraw = () => {
    onWithdraw?.();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed
          inset-0
          z-50
          flex
          items-center
          justify-center
          bg-black/45
          p-5
          backdrop-blur-sm
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.97,
          }}
          transition={{
            duration: 0.22,
            ease: "easeOut",
          }}
          onClick={(e) => e.stopPropagation()}
          className="
            w-full
            max-w-lg
            rounded-3xl
            bg-white
            shadow-2xl
          "
        >
          {/* Header */}

          <div
            className="
    flex
    items-start
    justify-between
    gap-4
    border-b
    border-[#E9E5DD]
    p-5
    sm:p-7
  "
          >
            <div className="flex min-w-0 items-start gap-4">
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-red-50
                "
              >
                <AlertTriangle size={28} className="text-red-600" />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[#14171A]">
                  Withdraw Proposal
                </h2>

                <p className="mt-1 text-sm text-[#8B877F]">
                  This action requires confirmation.
                </p>
              </div>
            </div>

            <button
              className="
    shrink-0
    rounded-xl
    p-2
    transition
    hover:bg-[#F6F4F0]
  "
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}

          <div className="space-y-5 p-7">
            <p className="leading-7 text-[#555555]">
              Are you sure you want to withdraw this proposal?
            </p>

            <div
              className="
                rounded-2xl
                border
                border-red-100
                bg-red-50
                p-5
              "
            >
              <p className="font-medium text-red-700">Before you continue</p>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-red-600">
                <li>Your proposal will no longer be visible to the client.</li>

                <li>
                  You won't be considered for this project unless you submit a
                  new proposal.
                </li>

                <li>
                  If the project is still open, you can apply again later.
                </li>
              </ul>
            </div>
          </div>

          {/* Footer */}

          <div className="flex flex-col-reverse gap-3 border-t border-[#E9E5DD] p-7 sm:flex-row sm:justify-end">
            <button
              onClick={onClose}
              className="
                rounded-xl
                border
                border-[#E9E5DD]
                px-5
                py-3
                font-medium
                text-[#14171A]
                transition
                hover:border-[#14171A]
              "
            >
              Keep Proposal
            </button>

            <button
              onClick={handleWithdraw}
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
              Withdraw Proposal
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
