export default function BidFilters({
  status,
  sort,
  onStatusChange,
  onSortChange,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Status */}

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="
          cursor-pointer
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-3
          text-[#14171A]
          outline-none
          transition
        "
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="accepted">Accepted</option>
        <option value="rejected">Rejected</option>
        <option value="withdrawn">Withdrawn</option>
      </select>

      {/* Sort */}

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="
          cursor-pointer
          rounded-2xl
          border
          border-[#E9E5DD]
          bg-white
          px-4
          py-3
          text-[#14171A]
          outline-none
          transition
        "
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="highest_bid">Highest Bid</option>
        <option value="lowest_bid">Lowest Bid</option>
      </select>
    </div>
  );
}
