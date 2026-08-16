import Skeleton from "./Skeleton";

function ConversationRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-4">
      <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

function MessageBubbleSkeleton({ isOwn = false, width = "w-2/3" }) {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <Skeleton className={`h-12 ${width} rounded-2xl`} />
    </div>
  );
}

export default function MessagesPageLoader() {
  return (
    <div className="grid h-full overflow-hidden bg-surface lg:rounded-3xl lg:border lg:border-border lg:grid-cols-[280px_1fr]">
      {/* Conversation list pane */}
      <div className="border-r border-border">
        <div className="space-y-1 p-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <ConversationRowSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Chat pane */}
      <div className="hidden h-full min-h-0 flex-col overflow-hidden lg:flex">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border p-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 min-h-0 space-y-4 overflow-y-auto bg-bone p-3 sm:p-4 lg:p-5">
          <MessageBubbleSkeleton isOwn={false} width="w-1/2" />
          <MessageBubbleSkeleton isOwn={true} width="w-2/5" />
          <MessageBubbleSkeleton isOwn={false} width="w-2/3" />
          <MessageBubbleSkeleton isOwn={false} width="w-1/3" />
          <MessageBubbleSkeleton isOwn={true} width="w-1/2" />
        </div>

        {/* Input bar */}
        <div className="border-t border-border p-4">
          <Skeleton className="h-12 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
