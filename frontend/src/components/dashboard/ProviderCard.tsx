import Link from "next/link";
import type { ProviderData } from "@/lib/types";
import { StatusBadge } from "@/components/layout/StatusBadge";
import { ProviderStats } from "./ProviderStats";
import { LeadList } from "./LeadList";
import { PaginationControls } from "./PaginationControls";

interface Props {
  provider: ProviderData;
  onPageChange: (p: number) => void;
}

export function ProviderCard({ provider, onPageChange }: Props) {
  return (
    <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/dashboard/${provider.code}`} className="text-lg font-semibold text-slate-900 hover:text-indigo-600">
              {provider.name}
            </Link>
            <p className="text-xs text-slate-500">
              Services: {provider.servicesOffered.map((s) => s.replace("service-", "Service ")).join(", ")}
            </p>
          </div>
          <StatusBadge label={provider.isActive ? "Active" : "Inactive"} tone={provider.isActive ? "green" : "red"} />
        </div>
        <ProviderStats monthlyQuota={provider.monthlyQuota} leadsUsed={provider.leadsUsed} remainingQuota={provider.remainingQuota} />
        <LeadList leads={provider.leads} />
      </div>
      <PaginationControls page={provider.pagination.page} totalPages={provider.pagination.totalPages} onPageChange={onPageChange} />
    </section>
  );
}
