export default function PaymentStatusBadge({ status }) {
  const styles = {
    held: {
      label: "Held in Escrow",
      className: "bg-amber-50 text-amber-700 border border-amber-200",
    },
    released: {
      label: "Released",
      className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    },
    refunded: {
      label: "Refunded",
      className: "bg-slate-100 text-slate-700 border border-slate-200",
    },
    failed: {
      label: "Failed",
      className: "bg-red-50 text-red-700 border border-red-200",
    },
    requires_payment: {
      label: "Pending Payment",
      className: "bg-blue-50 text-blue-700 border border-blue-200",
    },
  };

  const payment = styles[status] ?? {
    label: status,
    className: "bg-[#F6F4F0] text-[#14171A] border border-[#E9E5DD]",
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
        ${payment.className}
      `}
    >
      {payment.label}
    </span>
  );
}
