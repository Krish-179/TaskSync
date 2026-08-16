import { motion } from "framer-motion";

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "held",
    label: "Held",
  },
  {
    id: "released",
    label: "Released",
  },
  {
    id: "refunded",
    label: "Refunded",
  },
  {
    id: "failed",
    label: "Failed",
  },
];

export default function PaymentFilters({ active, counts = {}, onChange }) {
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
                whitespace-nowrap
                rounded-xl
                border
                px-4
                py-2
                text-sm
                font-medium
                transition

                ${
                  selected
                    ? "border-[#14171A] bg-[#14171A] text-white"
                    : "border-[#E9E5DD] bg-white text-[#6E7378] hover:bg-[#F6F4F0]"
                }
              `}
            >
              {filter.label}

              <span
                className={`
                  ml-2
                  rounded-full
                  px-2
                  py-0.5
                  text-xs

                  ${
                    selected
                      ? "bg-white/20 text-white"
                      : "bg-[#F6F4F0] text-[#6E7378]"
                  }
                `}
              >
                {counts[filter.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
