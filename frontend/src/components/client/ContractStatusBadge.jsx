export default function ContractStatusBadge({ status }) {
  const styles = {
    active: "bg-blue-100 text-blue-700",

    delivered: "bg-amber-100 text-amber-700",

    completed: "bg-green-100 text-green-700",

    disputed: "bg-red-100 text-red-700",

    cancelled: "bg-gray-100 text-gray-700",
  };

  const labels = {
    active: "Active",

    delivered: "Delivered",

    completed: "Completed",

    disputed: "Disputed",

    cancelled: "Cancelled",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${styles[status] || styles.active}
      `}
    >
      {labels[status] || "Active"}
    </span>
  );
}
