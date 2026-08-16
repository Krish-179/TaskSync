import { ArrowUpDown } from "lucide-react";

const options = [
  {
    value: "newest",
    label: "Newest",
  },
  {
    value: "lowest_price",
    label: "Lowest Price",
  },
  {
    value: "highest_rating",
    label: "Highest Rating",
  },
  {
    value: "fastest_delivery",
    label: "Fastest Delivery",
  },
];

export default function BidSort({ value, onChange }) {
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
