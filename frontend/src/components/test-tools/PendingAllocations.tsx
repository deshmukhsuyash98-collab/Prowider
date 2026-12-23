import type { LeadItemData } from "@/lib/types";

interface Props {
  leads: LeadItemData[];
  disabled: boolean;
  onRetry: (id: string) => void;
}

export function PendingAllocations({ leads, disabled, onRetry }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
      <h2 className="text-base font-semibold text-slate-900">Pending Lead Allocations ({leads.length})</h2>
      {leads.length === 0 ? (
        <p className="text-xs text-slate-500">No pending lead allocations.</p>
      ) : (
        <div className="space-y-2">
          {leads.map((lead) => (
            <div key={lead._id} className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs">
              <div>
                <p className="font-semibold text-slate-900">{lead.customerName} ({lead.serviceName})</p>
                <p className="text-amber-800">{lead.pendingReason || "Awaiting eligible providers"}</p>
              </div>
              <button disabled={disabled} onClick={() => onRetry(lead._id)} className="rounded bg-amber-600 px-2.5 py-1 font-medium text-white disabled:opacity-40">
                Retry
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
