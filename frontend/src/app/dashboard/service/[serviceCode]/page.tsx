"use client";

import { useParams } from "next/navigation";
import { useDashboardData } from "@/hooks/useDashboardData";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { ProviderGrid } from "@/components/dashboard/ProviderGrid";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

export default function ServiceDashboardPage() {
  const { serviceCode } = useParams<{ serviceCode: string }>();
  const { providers, search, setSearch, setService, setPage, loading, refreshing, error, liveConnected, refresh } =
    useDashboardData({ fixedService: serviceCode });

  return (
    <div className="space-y-6">
      <DashboardHeader liveConnected={liveConnected} refreshing={refreshing} onRefresh={refresh} title={`${serviceCode?.replace("service-", "Service ")} Dashboard`} />
      <DashboardFilters search={search} service={serviceCode} onSearchChange={setSearch} onServiceChange={setService} />
      {error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
      {loading ? (
        <DashboardSkeleton count={4} />
      ) : (
        <ProviderGrid providers={providers} onPageChange={setPage} />
      )}
    </div>
  );
}
