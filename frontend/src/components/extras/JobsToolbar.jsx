import { RotateCcw, Search } from "lucide-react";

export default function JobsToolbar({
  categories =[],
  filters = {},
  search = "",
  totalCount = 0,
  onChange = () => {},
  onSearchChange = () => {},
  onClear = () => {},
}) {
  return (
    <div className="rounded-3xl border border-[#E9E5DD] bg-white p-5">
      <div className="mb-5 ms-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#14171A]">
            {totalCount} Job{totalCount !== 1 ? "s" : ""} Found
          </h2>
          <p className="mt-1 text-sm text-[#8B877F]">
            Discover opportunities from verified clients.
          </p>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B877F]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search jobs by title or description..."
            className="h-12 w-full rounded-2xl border border-[#E9E5DD] bg-[#FCFBF9] pl-11 pr-4 outline-none transition focus:border-[#B5754A]"
          />
        </div>
      </div>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 xl:grid-cols-5">
        <select
          value={filters.category || ""}
          onChange={(e) => onChange("category", e.target.value)}
          className="h-12 w-full rounded-2xl border border-[#E9E5DD] bg-[#FCFBF9] px-4 outline-none transition"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={filters.budget || ""}
          onChange={(e) => onChange("budget", e.target.value)}
          className="h-12 w-full rounded-2xl border border-[#E9E5DD] bg-[#FCFBF9] px-4 outline-none transition"
        >
          <option value="">Any Budget</option>
          <option>Under ₹10k</option>
          <option>₹10k - ₹25k</option>
          <option>₹25k - ₹50k</option>
          <option>₹50k+</option>
        </select>

        <select
          value={filters.duration || ""}
          onChange={(e) => onChange("duration", e.target.value)}
          className="h-12 w-full rounded-2xl border border-[#E9E5DD] bg-[#FCFBF9] px-4 outline-none transition"
        >
          <option value="">Any Duration</option>
          <option>Less than 1 Week</option>
          <option>1 - 4 Weeks</option>
          <option>1 - 3 Months</option>
          <option>3+ Months</option>
        </select>

        <select
          value={filters.sort || "newest"}
          onChange={(e) => onChange("sort", e.target.value)}
          className="h-12 w-full rounded-2xl border border-[#E9E5DD] bg-[#FCFBF9] px-4 outline-none transition"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="budget_high">Highest Budget</option>
          <option value="budget_low">Lowest Budget</option>
          <option value="proposals">Most Proposals</option>
        </select>

        <button
          onClick={onClear}
          className="w-full xl:w-auto inline-flex h-12 items-center gap-2 rounded-2xl border border-[#E9E5DD] bg-white px-5 font-medium text-[#14171A] transition hover:border-[#B5754A] hover:text-[#B5754A]"
        >
          <RotateCcw size={18} />
          Clear Filters
        </button>
      </div>
    </div>
  );
}
