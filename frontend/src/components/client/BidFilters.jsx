import { motion } from "framer-motion";

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "pending",
    label: "Pending",
  },
  {
    id: "accepted",
    label: "Accepted",
  },
  {
    id: "rejected",
    label: "Rejected",
  },
];

export default function BidFilters({ active, counts = {}, onChange }) {
  return (
    <div className="overflow-x-auto">
      <div className="flex w-max gap-3">
        {filters.map((filter) => {
          const selected = active === filter.id;

          return (
            <button
              key={filter.id}
              onClick={() => onChange(filter.id)}
              className={`
                relative
                rounded-full
                border
                px-4
                py-2
                text-sm
                font-medium
                transition

                ${
                  selected
                    ? "border-[#14171A] text-[#14171A]"
                    : "border-[#E9E5DD] text-[#8B877F] hover:border-[#14171A] hover:text-[#14171A]"
                }
              `}
            >
              {filter.label}

              <span className="ml-2 rounded-full bg-[#F6F4F0] px-2 py-0.5 text-xs">
                {counts[filter.id] ?? 0}
              </span>

              {selected && (
                <motion.div
                  layoutId="bid-filter"
                  transition={{
                    type: "spring",
                    stiffness: 450,
                    damping: 35,
                  }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#F6F4F0]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
