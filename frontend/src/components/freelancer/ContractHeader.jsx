import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  PlayCircle,
  ClipboardCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const statusConfig = {
  active: {
    label: "Active",
    className: "bg-green-100 text-green-700",
    icon: PlayCircle,
  },
  delivered: {
    label: "Delivered",
    className: "bg-amber-100 text-amber-700",
    icon: ClipboardCheck,
  },
  completed: {
    label: "Completed",
    className: "bg-blue-100 text-blue-700",
    icon: CheckCircle2,
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-gray-100 text-gray-700",
    icon: XCircle,
  },
};

export default function ContractHeader({ contract }) {
  const status = statusConfig[contract.status];
  const StatusIcon = status.icon;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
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
        p-5
        sm:p-7
      "
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        {/* Left */}

        <div className="min-w-0 flex-1">
          <h1
            className="
              text-2xl
              font-bold
              leading-tight
              text-[#14171A]
              sm:text-3xl
            "
          >
            {contract.title}
          </h1>

          <div
            className="
              mt-4
              flex
              flex-col
              gap-3
              text-sm
              text-[#6E7378]
              sm:flex-row
              sm:flex-wrap
              sm:items-center
              sm:gap-6
            "
          >
            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={17} />
              <span>{contract.client_name}</span>
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={17} />
              <span>
                Started{" "}
                {new Date(contract.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Status */}

        <div
          className={`
            inline-flex
            w-fit
            items-center
            gap-2
            rounded-full
            px-4
            py-2
            text-sm
            font-semibold
            ${status.className}
          `}
        >
          <StatusIcon size={16} />
          {status.label}
        </div>
      </div>
    </motion.section>
  );
}
