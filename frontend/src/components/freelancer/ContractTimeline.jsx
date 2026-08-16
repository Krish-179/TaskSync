import { motion } from "framer-motion";
import {
  PlayCircle,
  Upload,
  ClipboardCheck,
  CircleCheckBig,
  Check,
  Clock3,
} from "lucide-react";

const steps = [
  {
    key: "started",
    title: "Contract Started",
    description: "Project officially started.",
    icon: PlayCircle,
  },
  {
    key: "submitted",
    title: "Work Submission",
    description: "Waiting for work submission.",
    icon: Upload,
  },
  {
    key: "review",
    title: "Client Review",
    description: "Client approves the work.",
    icon: ClipboardCheck,
  },
  {
    key: "completed",
    title: "Completed",
    description: "Payment released successfully.",
    icon: CircleCheckBig,
  },
];

export default function ContractTimeline({ contract, submissions = [] }) {
  const latestSubmission =
    submissions.length > 0 ? submissions[submissions.length - 1] : null;

  const currentStep = contract.current_step;

  const getRightText = (index) => {
    switch (index) {
      case 0:
        return new Date(contract.created_at).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

      case 1:
        return latestSubmission
          ? new Date(latestSubmission.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "Pending";

      case 2:
        return contract.status === "review"
          ? "In Review"
          : currentStep > 2
            ? "Reviewed"
            : "Pending";

      case 3:
        return contract.status === "completed" ? "Done" : "Pending";

      default:
        return "";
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
          Progress Timeline
        </h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Current progress of this contract.
        </p>
      </div>

      {/* Timeline */}

      <div className="mt-8">
        {steps.map((step, index) => {
          const Icon = step.icon;

          const completed = index <= currentStep - 1;

          return (
            <div key={step.key} className="relative flex gap-5 pb-8 last:pb-0">
              {/* Line */}

              {index !== steps.length - 1 && (
                <div
                  className={`
                    absolute
                    left-[23px]
                    top-12
                    bottom-0
                    w-0.5
                    ${completed ? "bg-[#B5754A]" : "bg-[#E9E5DD]"}
                  `}
                />
              )}

              {/* Icon */}

              <div
                className={`
                  relative
                  z-10
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  transition

                  ${
                    completed
                      ? "bg-[#14171A] text-white"
                      : "bg-[#F6F4F0] text-[#8B877F]"
                  }
                `}
              >
                {completed ? <Check size={20} /> : <Icon size={20} />}
              </div>

              {/* Content */}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className={`
                        font-semibold

                        ${completed ? "text-[#14171A]" : "text-[#6E7378]"}
                      `}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#8B877F]">
                      {step.description}
                    </p>
                  </div>

                  <div
                    className={`
                      flex
                      items-center
                      gap-2
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-medium
                      whitespace-nowrap

                      ${
                        completed
                          ? "bg-green-100 text-green-700"
                          : "bg-[#F6F4F0] text-[#8B877F]"
                      }
                    `}
                  >
                    {completed ? <Check size={14} /> : <Clock3 size={14} />}

                    {getRightText(index)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
