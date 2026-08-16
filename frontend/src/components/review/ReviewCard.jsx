import { motion } from "framer-motion";
import { MessageSquareText, Star } from "lucide-react";

const ratingLabels = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

export default function ReviewCard({ title = "Review", review }) {
  if (!review) {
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

        <div
          className="
            flex
            flex-col
            items-center
            gap-4
            text-center
            sm:flex-row
            sm:text-left
          "
        >
          <div
            className="
              flex
              h-11
              w-11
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

            <p className="mt-1 text-sm text-[#8B877F]">
              No review has been submitted yet.
            </p>
          </div>
        </div>
      </motion.section>
    );
  }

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

      <div
        className="
          flex
          flex-col
          items-center
          gap-4
          text-center
          sm:flex-row
          sm:text-left
        "
      >
        <div
          className="
            flex
            h-11
            w-11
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

          <p className="mt-1 text-sm text-[#8B877F]">
            Feedback shared after completing the contract.
          </p>
        </div>
      </div>

      <div className="my-7 h-px bg-[#E9E5DD]" />

      {/* Rating */}

      <div>
        <div className="flex flex-wrap items-center gap-2">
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
          </div>

          <span className="text-lg font-semibold text-[#14171A]">
            {ratingLabels[review.rating]}
          </span>
        </div>

        <p className="mt-2 text-sm text-[#8B877F]">
          {new Date(review?.created_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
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
    </motion.section>
  );
}
