import type { ProviderData } from "@/lib/types";

export function StatStrip({ providers }: { providers: ProviderData[] }) {
  const totalQuota = providers.reduce((s, p) => s + p.monthlyQuota, 0);
  const totalUsed = providers.reduce((s, p) => s + p.leadsUsed, 0);
  const activeCount = providers.filter((p) => p.isActive).length;
  const remaining = Math.max(0, totalQuota - totalUsed);

  const items = [
    { label: "Active providers", value: `${activeCount} / ${providers.length}` },
    { label: "Leads delivered", value: String(totalUsed) },
    { label: "Remaining capacity", value: String(remaining) },
    { label: "Utilization", value: totalQuota ? `${Math.round((totalUsed / totalQuota) * 100)}%` : "0%" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="chai-card p-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{item.label}</p>
          <p className="mt-1 font-montserrat text-2xl font-semibold text-slate-900">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
