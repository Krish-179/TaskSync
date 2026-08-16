import { motion } from "framer-motion";
import { MessageSquareText, Star, Pencil } from "lucide-react";

const ratingLabels = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

export default function ReviewSection({
  title = "Review",
  review,
  targetName,
  onReview,
  onEdit,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-7
      "
    >
      {/* Header */}

      {/* Header */}

      <div
        className="
    flex
    flex-col
    items-center
    gap-4
    text-center
    sm:flex-row
    sm:items-center
    sm:text-left
  "
      >
        <div
          className="
        flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-2xl
        bg-[#F6F4F0]
        "
        >
          <MessageSquareText size={20} className="text-[#B5754A]" />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#14171A]">{title}</h2>

          <p className="mt-1 text-sm leading-6 text-[#8B877F]">
            Share your experience working with{" "}
            <span className="font-medium text-[#14171A]">{targetName}</span>.
          </p>
        </div>
      </div>

      <div className="my-7 h-px bg-[#E9E5DD]" />

      {!review ? (
        <>
          {/* Empty State */}

          <div className="flex flex-col items-center text-center">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={28} className="text-[#D9D3C8]" />
              ))}
            </div>

            <h3 className="mt-6 text-xl font-semibold text-[#14171A]">
              Leave a Review
            </h3>

            <p className="mt-2 max-w-lg text-sm leading-7 text-[#8B877F]">
              Your feedback helps build trust on TaskSync and lets others know
              what it was like working with{" "}
              <span className="font-medium text-[#14171A]">{targetName}</span>.
            </p>

            <button
              onClick={onReview}
              className="
                mt-7
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-[#14171A]
                px-6
                py-3
                font-medium
                text-white
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:bg-[#25292D]
                hover:shadow-lg
              "
            >
              Leave Review
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Rating */}

          <div
            className="
    flex
    flex-col
    gap-5
    sm:flex-row
    sm:items-start
    sm:justify-between
  "
          >
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={22}
                    className={
                      star <= review.rating
                        ? "fill-[#F5A524] text-[#F5A524]"
                        : "text-[#D9D3C8]"
                    }
                  />
                ))}

                <span className="ml-3 text-lg font-semibold text-[#14171A]">
                  {ratingLabels[review.rating]}
                </span>
              </div>

              <p className="mt-2 text-sm text-[#8B877F]">
                {new Date(review.created_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>

            <div className="flex justify-end sm:block">
              <button
                onClick={onEdit}
                className="
      inline-flex
      items-center
      gap-2
      rounded-xl
      border
      border-[#E9E5DD]
      bg-white
      px-5
      py-3
      font-medium
      text-[#14171A]
      transition-all
      duration-200
      hover:-translate-y-0.5
      hover:border-[#B5754A]
      hover:text-[#B5754A]
      hover:shadow-md
    "
              >
                <Pencil size={18} />
                Edit Review
              </button>
            </div>
          </div>

          {/* Comment */}

          {review.comment && (
            <div
              className="
                mt-6
                rounded-2xl
                border
                border-[#E9E5DD]
                bg-[#FCFBF9]
                p-5
              "
            >
              <p className="leading-8 text-[#555555]">{review.comment}</p>
            </div>
          )}
        </>
      )}
    </motion.section>
  );
}
