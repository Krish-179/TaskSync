import { motion } from "framer-motion";
import { Coins, ArrowRight } from "lucide-react";

export default function CreditSummary({ balance }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
      "
    >
      <div
        className="
          flex
          flex-col
          gap-8
          p-6
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >
        {/* Left */}

        <div className="flex items-center gap-5">
          <div
            className="
              flex
              h-16
              w-16
              shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-[#F6F4F0]
            "
          >
            <Coins size={30} className="text-[#B5754A]" />
          </div>

          <div>
            <p className="text-sm font-medium text-[#8B877F]">
              Available Credits
            </p>

            <h2 className="mt-1 text-4xl font-bold text-[#14171A]">
              {balance}
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#6E7378]">
              Credits are required to submit proposals for jobs.
            </p>
          </div>
        </div>

        {/* Right */}

        {/* Right */}

        <div
          className="
    flex
    max-w-sm
    flex-col
    items-start
    rounded-2xl
    bg-[#FCFBF9]
    p-5
  "
        >
          <p className="text-sm font-semibold text-[#14171A]">
            How credits work
          </p>

          <p className="mt-2 text-sm leading-6 text-[#6E7378]">
  Each proposal costs <strong>1 credit</strong>. Buy more credits anytime to
  keep bidding.
</p>
        </div>
      </div>
    </motion.section>
  );
}
