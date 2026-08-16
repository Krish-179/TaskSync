import { Search } from "lucide-react";

export default function JobSearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Search
        size={20}
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-[#8B877F]
        "
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search jobs..."
        className="
          w-full
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          py-3
          pl-12
          pr-4
          text-[#14171A]
          outline-none
          transition
          placeholder:text-[#8B877F]
          focus:border-[#14171A]
        "
      />
    </div>
  );
}
