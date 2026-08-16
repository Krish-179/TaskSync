import { Search } from "lucide-react";

export default function JobSearch({
  value,
  onChange,
  placeholder = "Search jobs...",
}) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="
          pointer-events-none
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
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          py-3
          pl-11
          pr-4
          text-[#14171A]
          outline-none
          transition-all
          placeholder:text-[#A5A19A]
          focus:border-[#B5754A]
          focus:ring-4
          focus:ring-[#B5754A]/10
        "
      />
    </div>
  );
}
