import { useState } from "react";
import type { ProviderData } from "@/lib/types";
import { ConfirmDialog } from "@/components/layout/ConfirmDialog";

interface Props {
  providers: ProviderData[];
  disabled: boolean;
  onToggle: (code: string, isActive: boolean) => void;
}

export function QuotaOverview({ providers, disabled, onToggle }: Props) {
  const [confirmCode, setConfirmCode] = useState<string | null>(null);

  const handleToggle = (p: ProviderData) => {
    if (p.isActive) setConfirmCode(p.code);
    else onToggle(p.code, true);
  };

  return (
    <div className="chai-card p-5 space-y-3">
      <h2 className="font-montserrat text-base font-semibold text-slate-900">Provider Quotas & Status</h2>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {providers.map((p) => (
          <div key={p._id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-xs">
            <div>
              <p className="font-semibold text-slate-900">{p.name}</p>
              <p className="text-slate-600">{p.leadsUsed}/{p.monthlyQuota} used ({p.remainingQuota} left)</p>
            </div>
            <button disabled={disabled} onClick={() => handleToggle(p)} className={`btn-tactile rounded-lg px-2.5 py-1 font-semibold disabled:opacity-40 ${p.isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {p.isActive ? "Active" : "Inactive"}
            </button>
          </div>
        ))}
      </div>
      <ConfirmDialog
        open={Boolean(confirmCode)}
        title={`Set ${confirmCode} inactive?`}
        description="Inactive providers will not receive new leads. If this is a mandatory provider, incoming leads for its service will become pending allocation."
        onCancel={() => setConfirmCode(null)}
        onConfirm={() => { if (confirmCode) onToggle(confirmCode, false); setConfirmCode(null); }}
      />
    </div>
  );
}
