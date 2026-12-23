export function DashboardSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={`grid gap-5 ${count > 1 ? "lg:grid-cols-2" : ""}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 animate-pulse">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="h-5 w-32 rounded bg-slate-200" />
              <div className="h-3 w-44 rounded bg-slate-100" />
            </div>
            <div className="h-5 w-16 rounded-full bg-slate-200" />
          </div>
          <div className="rounded-lg bg-slate-50 p-3 space-y-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 rounded bg-slate-200" />
              <div className="h-8 rounded bg-slate-200" />
              <div className="h-8 rounded bg-slate-200" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200" />
          </div>
          <div className="space-y-2">
            <div className="h-16 rounded-lg bg-slate-100" />
            <div className="h-16 rounded-lg bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
