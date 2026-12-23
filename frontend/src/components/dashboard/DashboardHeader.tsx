import Link from "next/link";
import { RefreshCw, Radio } from "lucide-react";

interface Props {
  liveConnected: boolean;
  refreshing?: boolean;
  onRefresh: () => void;
  title?: string;
}

const SERVICE_LINKS = [
  { href: "/dashboard", label: "All Providers" },
  { href: "/dashboard/service/service-1", label: "Service 1" },
  { href: "/dashboard/service/service-2", label: "Service 2" },
  { href: "/dashboard/service/service-3", label: "Service 3" },
];

export function DashboardHeader({ liveConnected, refreshing = false, onRefresh, title = "Provider Dashboard" }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-600">Live quotas and distributed leads (auto-updates via SSE).</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${liveConnected ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            <Radio className="h-3.5 w-3.5" />
            {liveConnected ? "Live SSE Connected" : "Reconnecting..."}
          </span>
          <button type="button" onClick={onRefresh} disabled={refreshing} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60">
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {SERVICE_LINKS.map((s) => (
          <Link key={s.href} href={s.href} className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600">
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
