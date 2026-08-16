import { AnimatePresence, motion } from "framer-motion";
import { X, IndianRupee, CalendarDays, FileText } from "lucide-react";
import { useEffect, useState } from "react";

export default function EditProposalModal({ open, onClose, bid, onSave }) {
  const [amount, setAmount] = useState("");
  const [deliveryDate, setdeliveryDate] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => {
    if (bid) {
      setAmount(bid.price || "");
      setdeliveryDate(bid.delivery_date || "");
      setCoverLetter(bid.pitch || "");
    }
  }, [bid]);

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

  const handleSave = () => {
    onSave?.({
      amount,
      deliveryDate,
      coverLetter,
    });

    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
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
  my-6
  flex
  max-h-[90vh]
  w-full
  max-w-2xl
  flex-col
  overflow-hidden
  rounded-3xl
  bg-white
  shadow-2xl
"
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b border-[#E9E5DD] p-7">
            <div>
              <h2 className="text-2xl font-semibold text-[#14171A]">
                Edit Proposal
              </h2>

              <p className="mt-2 text-sm text-[#8B877F]">
                Update your proposal before the client reviews it.
              </p>
            </div>

            <button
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

          <div className="flex-1 space-y-6 overflow-y-auto p-7">
            {/* Bid Amount */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#14171A]">
                Bid Amount
              </label>

              <div className="relative">
                <IndianRupee
                  size={18}
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-[#8B877F]
                  "
                />

                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-[#E9E5DD]
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-[#14171A]
                  "
                />
              </div>
            </div>

            {/* Delivery */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#14171A]">
                Delivery Time
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-[#8B877F]
                  "
                />

                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setdeliveryDate(e.target.value)}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-[#E9E5DD]
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-[#14171A]
                  "
                />
              </div>
            </div>

            {/* Cover Letter */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#14171A]">
                Cover Letter
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="
                    absolute
                    left-4
                    top-4
                    text-[#8B877F]
                  "
                />

                <textarea
                  rows={7}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Describe why you're the right freelancer for this project..."
                  className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-[#E9E5DD]
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-[#14171A]
                  "
                />
              </div>

              <div className="mt-2 flex justify-end">
                <span className="text-xs text-[#8B877F]">
                  {coverLetter.length}/2000
                </span>
              </div>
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
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="
                rounded-xl
                bg-[#14171A]
                px-6
                py-3
                font-medium
                text-white
                transition
                hover:bg-[#25292D]
              "
            >
              Save Changes
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
