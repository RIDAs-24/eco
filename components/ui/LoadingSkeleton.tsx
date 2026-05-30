import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
}

export function LoadingSkeleton({ className, lines = 1 }: LoadingSkeletonProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 rounded-lg bg-white/5 animate-pulse"
          style={{ width: `${85 - i * 10}%` }}
        />
      ))}
    </div>
  );
}

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/5 bg-white/3 p-6 space-y-4 animate-pulse",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/5" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-white/5 rounded-lg w-32" />
          <div className="h-3 bg-white/5 rounded-lg w-24" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded-lg" />
        <div className="h-3 bg-white/5 rounded-lg w-4/5" />
        <div className="h-3 bg-white/5 rounded-lg w-3/5" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/3 animate-pulse"
        >
          <div className="w-8 h-8 rounded-full bg-white/5 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 bg-white/5 rounded w-1/4" />
            <div className="h-3 bg-white/5 rounded w-1/3" />
          </div>
          <div className="h-6 w-20 bg-white/5 rounded-full" />
          <div className="h-5 w-16 bg-white/5 rounded" />
        </div>
      ))}
    </div>
  );
}
