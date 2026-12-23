"use client";

import { useParams } from "next/navigation";
import { useDashboardData } from "@/hooks/useDashboardData";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { ProviderCard } from "@/components/dashboard/ProviderCard";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

export default function SingleProviderDashboardPage() {
  const { code } = useParams<{ code: string }>();
  const { providers, search, setSearch, service, setService, setPage, loading, refreshing, error, liveConnected, refresh } =
    useDashboardData({ providerCode: code });

  const provider = providers[0];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <DashboardHeader liveConnected={liveConnected} refreshing={refreshing} onRefresh={refresh} title={`${code?.replace("provider-", "Provider ")} Dashboard`} />
      <DashboardFilters search={search} service={service} onSearchChange={setSearch} onServiceChange={setService} />
      {error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
      {loading ? (
        <DashboardSkeleton count={1} />
      ) : provider ? (
        <ProviderCard provider={provider} onPageChange={setPage} />
      ) : (
        <div className="py-12 text-center text-sm text-slate-500">Provider not found.</div>
      )}
    </div>
  );
}
