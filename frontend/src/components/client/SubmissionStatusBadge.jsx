export default function SubmissionStatusBadge({ status }) {
  const styles = {
    submitted: "bg-blue-100 text-blue-700",

    approved: "bg-green-100 text-green-700",

    revision_requested: "bg-amber-100 text-amber-700",
  };

  const labels = {
    submitted: "Submitted",

    approved: "Approved",

    revision_requested: "Revision Requested",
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
        ${styles[status] || styles.submitted}
      `}
    >
      {labels[status] || "Submitted"}
    </span>
  );
}
