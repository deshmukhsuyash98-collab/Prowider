import { Clock, MapPin, Phone } from "lucide-react";
import type { LeadItemData } from "@/lib/types";
import { StatusBadge } from "@/components/layout/StatusBadge";

export function LeadItem({ lead }: { lead: LeadItemData }) {
  const dateStr = new Date(lead.assignedAt || lead.createdAt).toLocaleString();
  return (
    <div className="animate-pop chai-card p-3.5 text-xs space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold text-slate-900">{lead.customerName}</span>
        <div className="flex items-center gap-1.5">
          <StatusBadge label={lead.serviceName} tone="indigo" />
          {lead.role && <StatusBadge label={lead.role} tone={lead.role === "mandatory" ? "amber" : "slate"} />}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
        <span className="inline-flex items-center gap-1 font-mono text-[11px]"><Phone className="h-3 w-3 text-indigo-500" />{lead.mobileNumber}</span>
        <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3 text-emerald-500" />{lead.city}</span>
      </div>
      <p className="text-slate-700">{lead.description}</p>
      <p className="inline-flex items-center gap-1 text-[11px] text-slate-400"><Clock className="h-3 w-3" />{dateStr}</p>
    </div>
  );
}
