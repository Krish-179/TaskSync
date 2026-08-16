import { motion } from "framer-motion";

export default function ContractTabs({
  activeTab,
  onChange,
  submissionCount = 0,
}) {
  const tabs = [
    {
      id: "overview",
      label: "Overview",
    },
    {
      id: "submissions",
      label: `Submissions (${submissionCount})`,
    },
  ];

  return (
    <div className="mt-8 border-b border-[#E9E5DD]">
      <div className="flex gap-8 overflow-x-auto">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                relative
                whitespace-nowrap
                pb-4
                text-sm
                font-semibold
                transition-colors

                ${
                  active
                    ? "text-[#14171A]"
                    : "text-[#8B877F] hover:text-[#14171A]"
                }
              `}
            >
              {tab.label}

              {active && (
                <motion.span
                  layoutId="contract-tab"
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 35,
                  }}
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-0.5
                    w-full
                    rounded-full
                    bg-[#B5754A]
                  "
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
