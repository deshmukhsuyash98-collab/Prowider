import type { LeadItemData } from "@/lib/types";
import { LeadItem } from "./LeadItem";

export function LeadList({ leads }: { leads: LeadItemData[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
        No matching leads received yet.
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
