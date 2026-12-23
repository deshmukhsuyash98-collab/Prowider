import type { LeadItemData } from "@/lib/types";
import { LeadItem } from "./LeadItem";

export function LeadList({ leads }: { leads: LeadItemData[] }) {
  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1.5 py-4 text-center text-xs text-slate-500">
        <img src="/illustrations/empty-leads.svg" alt="No leads" className="h-20 w-auto opacity-85" />
        <span>No matching leads received yet.</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {leads.map((lead) => (
        <LeadItem key={lead.assignmentId || lead._id} lead={lead} />
      ))}
    </div>
  );
}
