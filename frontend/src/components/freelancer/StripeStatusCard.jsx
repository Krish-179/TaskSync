import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { completePayoutSetup } from "../../services/auth";
import { useToast } from "../../context/ToastContext";
import getErrorMessage from "../../helper/getErrorMessage";

export default function StripeStatusCard({ onboardingComplete, onSetup }) {
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const handleClick = async () => {
    setLoading(true);
    try {
      await completePayoutSetup();
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    } finally {
      setLoading(false);
    }
  };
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
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">
          Payout Settings
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Manage how you receive payments for completed contracts.
        </p>
      </div>

      {/* Content */}

      <div
        className={`
          mt-8
          rounded-2xl
          border
          p-5

          ${
            onboardingComplete
              ? "border-green-200 bg-green-50"
              : "border-amber-200 bg-amber-50"
          }
        `}
      >
        <div className="flex items-start gap-4">
          <div
            className={`
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-2xl

              ${onboardingComplete ? "bg-green-100" : "bg-amber-100"}
            `}
          >
            {onboardingComplete ? (
              <CheckCircle2 size={24} className="text-green-600" />
            ) : (
              <AlertTriangle size={24} className="text-amber-600" />
            )}
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#14171A]">
              {onboardingComplete
                ? "Payout Account Ready"
                : "Complete Payout Setup"}
            </h3>

            <p className="mt-2 leading-7 text-[#6E7378]">
              {onboardingComplete
                ? "Your payout account is connected and ready. Payments from approved contracts will be transferred automatically."
                : "Before receiving payments, you need to complete your payout account setup. This only takes a few minutes."}
            </p>

            <button
              onClick={() => {
                handleClick();
                onSetup();
              }}
              disabled={onboardingComplete || loading}
              className={`
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                px-5
                py-3
                font-medium
                transition

                ${
                  onboardingComplete
                    ? "cursor-default bg-[#F6F4F0] text-[#8B877F]"
                    : "bg-[#14171A] text-white hover:bg-[#25292D] disabled:cursor-not-allowed disabled:opacity-60"
                }
              `}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : onboardingComplete ? (
                "Connected"
              ) : (
                "Complete Setup"
              )}

              {!onboardingComplete && <ExternalLink size={18} />}
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
