const filters = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function JobFilters({ value, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {filters.map((filter) => {
        const active = value === filter.value;

        return (
          <button
            key={filter.value}
            onClick={() => onChange(filter.value)}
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
                active
                  ? "border-[#14171A] bg-[#14171A] text-white"
                  : "border-[#E9E5DD] bg-white text-[#6E7378] hover:bg-[#F6F4F0]"
              }
            `}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
