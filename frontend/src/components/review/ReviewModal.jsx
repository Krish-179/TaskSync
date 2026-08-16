import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { createReview, updateReview } from "../../services/auth";
import { useToast } from "../../context/ToastContext";

export default function ReviewModal({
  open,
  onClose,
  contractId = null,
  onSubmit,
  targetName,
  review = null,
}) {
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(0);

  const [hovered, setHovered] = useState(0);

  const [comment, setComment] = useState("");

  useEffect(() => {
    if (!open) {
      setRating(0);
      setHovered(0);
      setComment("");
      return;
    }

    if (review) {
      setRating(review.rating);
      setComment(review.comment || "");
    } else {
      setRating(0);
      setComment("");
    }
  }, [open, review]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[90]
              bg-black/40
              backdrop-blur-sm
            "
          />

          {/* Modal */}

          <div
            className="
              fixed
              inset-0
              z-[91]
              flex
              items-center
              justify-center
              p-4
            "
          >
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
                flex
                w-full
                max-w-xl
                flex-col
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-2xl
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
                    {review ? "Edit Review" : "Leave a Review"}
                  </h2>

                  <p className="mt-2 text-sm text-[#8B877F]">
                    Share your experience working with{" "}
                    <span className="font-medium text-[#14171A]">
                      {targetName}
                    </span>
                    .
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

              <div className="space-y-8 p-6">
                {/* Rating */}

                <div className="text-center">
                  <p className="mb-5 text-sm font-medium text-[#14171A]">
                    Overall Rating
                  </p>

                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHovered(star)}
                        onMouseLeave={() => setHovered(0)}
                        className="transition hover:scale-110"
                      >
                        <Star
                          size={34}
                          className={
                            (hovered || rating) >= star
                              ? "fill-[#F5A524] text-[#F5A524]"
                              : "text-[#D9D3C8]"
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#14171A]">
                    Comment (Optional)
                  </label>

                  <textarea
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell them what went well or what could be improved..."
                    className="
                      w-full
                      resize-none
                      rounded-2xl
                      border
                      border-[#E9E5DD]
                      bg-[#FCFBF9]
                      p-4
                      outline-none
                      transition
                      focus:border-[#B5754A]
                      focus:bg-white
                    "
                  />
                </div>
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
                  type="button"
                  disabled={rating === 0 || submitting}
                  onClick={async () => {
                    try {
                      setSubmitting(true);

                      const data = {
                        rating,
                        comment: comment.trim(),
                      };

                      if (review) {
                        await updateReview(contractId, data);
                        showToast(
                          "success",
                          "Review updated",
                          "Your changes have been saved successfully.",
                        );
                      } else {
                        await createReview(contractId, data);
                        showToast(
                          "success",
                          "Review submitted",
                          "Thank you for sharing your feedback.",
                        );
                      }
                      
                      onSubmit?.();
                      onClose();
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className={`
                    rounded-xl
                    px-5
                    py-3
                    font-medium
                    text-white
                    transition

                    ${
                      rating === 0 || submitting
                        ? "cursor-not-allowed bg-[#C9C5BE]"
                        : "bg-[#14171A] hover:bg-[#25292D]"
                    }
                  `}
                >
                  {submitting
                    ? review
                      ? "Saving..."
                      : "Submitting..."
                    : review
                      ? "Save Changes"
                      : "Submit Review"}
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
