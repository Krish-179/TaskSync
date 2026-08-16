import Skeleton from "./Skeleton";

export default function PageLoader({ cards = 3, header = true }) {
  return (
    <div className="space-y-8">
      {header && (
        <div className="space-y-3">
          <Skeleton className="h-10 w-56" />
          <Skeleton className="h-5 w-80 max-w-full" />
        </div>
      )}

      <Skeleton className="h-36 w-full rounded-3xl sm:h-44" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: cards }).map((_, index) => (
          <Skeleton key={index} className="h-60 w-full rounded-3xl sm:h-72" />
        ))}
      </div>
    </div>
  );
}
