import type { LeadItemData } from "@/lib/types";
import { StatusBadge } from "@/components/layout/StatusBadge";

export function LeadItem({ lead }: { lead: LeadItemData }) {
  const dateStr = new Date(lead.assignedAt || lead.createdAt).toLocaleString();
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-slate-900">{lead.customerName}</span>
        <div className="flex items-center gap-1.5">
          <StatusBadge label={lead.serviceName} tone="indigo" />
          {lead.role && <StatusBadge label={lead.role} tone={lead.role === "mandatory" ? "amber" : "slate"} />}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-3 text-slate-600">
        <span>{lead.mobileNumber}</span>
        <span>• {lead.city}</span>
      </div>
      <p className="text-slate-700">{lead.description}</p>
      <p className="text-[11px] text-slate-400">Received: {dateStr}</p>
    </div>
  );
}
