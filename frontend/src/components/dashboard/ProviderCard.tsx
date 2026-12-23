import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  const short = provider.code.replace("provider-", "P");
  return (
    <section className="chai-card group flex flex-col justify-between p-5 space-y-4 sm:opacity-95 hover:opacity-100">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 font-montserrat text-xs font-semibold text-slate-900">
              {short}
            </span>
            <div>
              <Link href={`/dashboard/${provider.code}`} className="inline-flex items-center gap-1 font-montserrat text-base font-semibold tracking-tight text-slate-900 transition-colors hover:text-orange-500">
                {provider.name} <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </Link>
              <p className="text-xs text-slate-500">
                {provider.servicesOffered.map((s) => s.replace("service-", "Service ")).join(" · ")}
              </p>
            </div>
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
