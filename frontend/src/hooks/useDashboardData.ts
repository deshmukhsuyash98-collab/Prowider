"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { ProviderData } from "@/lib/types";
import { useToast } from "@/components/layout/ToastProvider";
import { useRealtimeEvents } from "./useRealtimeEvents";

interface Options {
  providerCode?: string;
  fixedService?: string;
}

export function useDashboardData(options: Options = {}) {
  const [providers, setProviders] = useState<ProviderData[]>([]);
  const [search, setSearch] = useState("");
  const [service, setService] = useState(options.fixedService || "");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  const activeService = options.fixedService || service;

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const data = await api.getProviders({ search, service: activeService, page, limit: 5 });
      let list = data.providers;
      if (options.providerCode) {
        list = list.filter((p) => p.code === options.providerCode);
      } else if (options.fixedService) {
        list = list.filter((p) => p.servicesOffered.includes(options.fixedService!));
      }
      setProviders(list);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [search, activeService, page, options.providerCode, options.fixedService]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const onLiveEvent = useCallback(() => {
    refresh();
    toast("Dashboard updated live", "success");
  }, [refresh, toast]);

  const liveConnected = useRealtimeEvents(onLiveEvent);

  return {
    providers,
    search,
    setSearch: (v: string) => { setSearch(v); setPage(1); },
    service: activeService,
    setService: (v: string) => { setService(v); setPage(1); },
    page,
    setPage,
    loading,
    refreshing,
    error,
    liveConnected,
    refresh,
  };
}
