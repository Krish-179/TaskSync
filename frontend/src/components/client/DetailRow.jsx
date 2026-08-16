export default function DetailRow({ label, value, className = "" }) {
  return (
    <div
      className={`
        flex
        flex-col
        gap-1
        py-4
        first:pt-0
        last:pb-0
        sm:flex-row
        sm:items-center
        sm:justify-between
        ${className}
      `}
    >
      <span className="text-sm font-medium text-[#8B877F]">{label}</span>

      <div className="font-medium text-[#14171A]">{value}</div>
    </div>
  );
}
