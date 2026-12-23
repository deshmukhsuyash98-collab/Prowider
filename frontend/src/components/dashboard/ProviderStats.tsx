interface Props {
  monthlyQuota: number;
  leadsUsed: number;
  remainingQuota: number;
}

export function ProviderStats({ monthlyQuota, leadsUsed, remainingQuota }: Props) {
  const pct = monthlyQuota > 0 ? Math.min(100, Math.round((leadsUsed / monthlyQuota) * 100)) : 0;
  const barColor = pct >= 100 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-indigo-600";

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Quota</p>
          <p className="text-lg font-bold text-slate-900">{monthlyQuota}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Received</p>
          <p className="text-lg font-bold text-indigo-600">{leadsUsed}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Remaining</p>
          <p className="text-lg font-bold text-emerald-600">{remainingQuota}</p>
        </div>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div className={`h-full ${barColor} transition-all duration-300`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
