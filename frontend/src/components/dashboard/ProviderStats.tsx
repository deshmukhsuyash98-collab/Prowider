interface Props {
  monthlyQuota: number;
  leadsUsed: number;
  remainingQuota: number;
}

export function ProviderStats({ monthlyQuota, leadsUsed, remainingQuota }: Props) {
  const pct = monthlyQuota > 0 ? Math.min(100, Math.round((leadsUsed / monthlyQuota) * 100)) : 0;

  return (
    <div className="space-y-2.5 border-y border-slate-200/80 py-3">
      <div className="grid grid-cols-3 divide-x divide-slate-200/80 text-center">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Quota</p>
          <p className="mt-0.5 font-montserrat text-base font-semibold text-slate-900">{monthlyQuota}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Received</p>
          <p className="mt-0.5 font-montserrat text-base font-semibold text-slate-900">{leadsUsed}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Remaining</p>
          <p className="mt-0.5 font-montserrat text-base font-semibold text-emerald-600">{remainingQuota}</p>
        </div>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200/70">
        <div className="h-full bg-neutral-700 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
