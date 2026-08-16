import { ArrowUpDown } from "lucide-react";

const options = [
  {
    value: "newest",
    label: "Newest",
  },
  {
    value: "oldest",
    label: "Oldest",
  },
  {
    value: "highest_price",
    label: "Highest Price",
  },
  {
    value: "lowest_price",
    label: "Lowest Price",
  },
];

export default function ContractSort({ value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <ArrowUpDown size={17} className="text-[#8B877F]" />

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          rounded-xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-2.5
          text-sm
          font-medium
          text-[#14171A]
          outline-none
          transition
          hover:border-[#D8D2C7]
          focus:border-[#14171A]
        "
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
