import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CircleAlert, Info, XCircle, X } from "lucide-react";

const variants = {
  success: {
    icon: CheckCircle2,
    iconColor: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  error: {
    icon: XCircle,
    iconColor: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  warning: {
    icon: CircleAlert,
    iconColor: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  info: {
    icon: Info,
    iconColor: "text-sky-600",
    bg: "bg-sky-50",
    border: "border-sky-200",
  },
};

export default function Toast({
  show,
  type = "success",
  title,
  message,
  onClose,
}) {
  const config = variants[type];

  const Icon = config.icon;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.95,
          }}
          transition={{
            duration: 0.2,
          }}
          className="
            fixed
            bottom-6
            right-6
            z-[999]
            w-[92vw]
            max-w-sm
          "
        >
          <div
            className={`
              flex
              items-start
              gap-4
              rounded-2xl
              border
              p-4
              shadow-xl
              backdrop-blur
              ${config.bg}
              ${config.border}
            `}
          >
            <div
              className={`
                mt-0.5
                ${config.iconColor}
              `}
            >
              <Icon size={22} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-[#14171A]">{title}</h3>

              {message && (
                <p className="mt-1 text-sm leading-6 text-[#6E7378]">
                  {message}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className="
                rounded-lg
                p-1
                text-[#8B877F]
                transition
                hover:bg-white/60
                hover:text-[#14171A]
              "
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
