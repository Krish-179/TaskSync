import Skeleton from "./Skeleton";

export default function ChatMessagesLoader() {
  return (
    <div className="flex h-full flex-1 flex-col">
      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-6">
        <Skeleton className="h-14 w-3/5 rounded-2xl" />

        <div className="flex justify-end">
          <Skeleton className="h-14 w-2/5 rounded-2xl" />
        </div>

        <Skeleton className="h-20 w-4/5 rounded-2xl" />

        <div className="flex justify-end">
          <Skeleton className="h-12 w-1/3 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
