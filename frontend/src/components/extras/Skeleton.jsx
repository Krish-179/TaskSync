export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`
        animate-pulse
        rounded-xl
        bg-[#ECE8E1]
        ${className}
      `}
    />
  );
}
