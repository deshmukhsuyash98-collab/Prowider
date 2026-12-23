import type { ProviderData } from "@/lib/types";

interface Props {
  providers: ProviderData[];
  disabled: boolean;
  onToggle: (code: string, isActive: boolean) => void;
}

export function QuotaOverview({ providers, disabled, onToggle }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
      <h2 className="text-base font-semibold text-slate-900">Provider Quotas & Status</h2>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {providers.map((p) => (
          <div key={p._id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-xs">
            <div>
              <p className="font-semibold text-slate-900">{p.name}</p>
              <p className="text-slate-600">{p.leadsUsed}/{p.monthlyQuota} used ({p.remainingQuota} left)</p>
            </div>
            <button
              disabled={disabled}
              onClick={() => onToggle(p.code, !p.isActive)}
              className={`rounded px-2 py-1 font-medium disabled:opacity-40 ${p.isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
            >
              {p.isActive ? "Active" : "Inactive"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
