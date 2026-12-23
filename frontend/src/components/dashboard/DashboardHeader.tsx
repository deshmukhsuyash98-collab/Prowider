"use client";

import { usePathname } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { ChaiTabs } from "@/components/layout/ChaiTabs";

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
  const pathname = usePathname();
  const tabs = SERVICE_LINKS.map((s) => ({ ...s, active: pathname === s.href }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="text-sm text-slate-600">Live quotas and distributed leads (auto-updates via SSE).</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${liveConnected ? "border-emerald-500/35 text-emerald-600" : "border-amber-500/35 text-amber-600"}`}>
            <span className="relative flex h-2 w-2">
              {liveConnected && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${liveConnected ? "bg-emerald-500" : "bg-amber-500"}`} />
            </span>
            {liveConnected ? "Live SSE Connected" : "Reconnecting..."}
          </span>
          <button type="button" onClick={onRefresh} disabled={refreshing} className="chai-card btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 font-montserrat text-xs font-semibold text-slate-700 disabled:opacity-60">
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin text-orange-500" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>
      <ChaiTabs items={tabs} variant="line" />
    </div>
  );
}
