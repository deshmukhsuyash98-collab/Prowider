"use client";

import { useDashboardData } from "@/hooks/useDashboardData";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { ProviderGrid } from "@/components/dashboard/ProviderGrid";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { StatStrip } from "@/components/dashboard/StatStrip";

export default function DashboardPage() {
  const { providers, search, setSearch, service, setService, setPage, loading, refreshing, error, liveConnected, refresh } =
    useDashboardData();

  return (
    <div className="space-y-6">
      <DashboardHeader liveConnected={liveConnected} refreshing={refreshing} onRefresh={refresh} />
      <DashboardFilters search={search} service={service} onSearchChange={setSearch} onServiceChange={setService} />
      {error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
      {loading ? (
        <DashboardSkeleton count={4} />
      ) : (
        <>
          <StatStrip providers={providers} />
          <ProviderGrid providers={providers} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

