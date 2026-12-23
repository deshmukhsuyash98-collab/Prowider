"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { LeadItemData, NotificationItem, PaymentItem, ProviderData } from "@/lib/types";
import { useRealtimeEvents } from "./useRealtimeEvents";

export function useTestTools() {
  const [adminKey, setAdminKey] = useState("prowider-admin-2026");
  const [verified, setVerified] = useState(false);
  const [providers, setProviders] = useState<ProviderData[]>([]);
  const [pendingLeads, setPendingLeads] = useState<LeadItemData[]>([]);
  const [failedNotifs, setFailedNotifs] = useState<NotificationItem[]>([]);
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [webhookEvents, setWebhookEvents] = useState<Array<{ _id: string; eventId: string; eventType: string; gatewayOrderId?: string; status: string; createdAt: string }>>([]);
  const [lastOrderId, setLastOrderId] = useState("");
  const [lastEventId, setLastEventId] = useState("");
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 25));

  const refreshAll = useCallback(async () => {
    try {
      const [pRes, lRes, nRes, payRes] = await Promise.all([
        api.getProviders({ limit: 1 }),
        api.getLeads("pending_allocation"),
        api.getNotifications("failed"),
        api.getPayments(),
      ]);
      setProviders(pRes.providers);
      setPendingLeads(lRes.leads);
      setFailedNotifs(nRes.notifications);
      setPayments(payRes.payments);
      setWebhookEvents(payRes.webhookEvents as typeof webhookEvents);
      if (payRes.payments[0]?.gatewayOrderId && !lastOrderId) {
        setLastOrderId(payRes.payments[0].gatewayOrderId);
      }
    } catch (err) {
      addLog(`Refresh error: ${err instanceof Error ? err.message : "Unknown"}`);
    }
  }, [lastOrderId]);

  useEffect(() => { refreshAll(); }, [refreshAll]);
  useRealtimeEvents(refreshAll);

  const verifyKey = async () => {
    if (verified) {
      setVerified(false);
      addLog("Admin test panel locked.");
      return;
    }
    try {
      await api.adminRequest("/api/test-tools/verify-key", adminKey);
      setVerified(true);
      addLog("Admin key verified. Test tools unlocked.");
    } catch (err) {
      setVerified(false);
      addLog(`Auth failed: ${err instanceof Error ? err.message : "Invalid key"}`);
    }
  };

  const generateLeads = async (count: number, serviceCode: string, simulateNotificationFailure = false) => {
    const batch = Array.from({ length: count }, (_, idx) => {
      const rand = Math.floor(1000000000 + Math.random() * 8999999999);
      return api.submitLead({
        customerName: `Test User ${idx + 1}`,
        mobileNumber: String(rand),
        city: "Mumbai",
        serviceCode,
        description: `Automated ${count}-lead test batch #${idx + 1}`,
        simulateNotificationFailure,
      });
    });
    const results = await Promise.allSettled(batch);
    const ok = results.filter((r) => r.status === "fulfilled").length;
    addLog(`Generated ${count} simultaneous leads for ${serviceCode}: ${ok} succeeded, ${results.length - ok} rejected/failed.`);
    await refreshAll();
  };

  const subscribeProvider = async (providerCode: string) => {
    try {
      const res = await api.subscribe(providerCode);
      setLastOrderId(res.payment.gatewayOrderId);
      addLog(`Created pending payment ${res.payment.gatewayOrderId} for ${providerCode}.`);
      await refreshAll();
    } catch (err) {
      addLog(`Subscribe error: ${err instanceof Error ? err.message : "Failed"}`);
    }
  };

  const simulateWebhook = async (mode: "success" | "failed" | "duplicate" | "invalid") => {
    if (!lastOrderId) return addLog("Create a pending subscription first.");
    try {
      const body =
        mode === "duplicate"
          ? { gatewayOrderId: lastOrderId, eventId: lastEventId || `evt_dup_${Date.now()}`, status: "success" }
          : { gatewayOrderId: lastOrderId, status: mode === "failed" ? "failed" : "success", invalidSignature: mode === "invalid" };
      const res = await api.adminRequest<{ eventId?: string; duplicate?: boolean; activated?: boolean; message?: string }>(
        "/api/test-tools/simulate-webhook",
        adminKey,
        body
      );
      if (res.eventId) setLastEventId(res.eventId);
      addLog(`Webhook (${mode}): ${res.duplicate ? res.message : res.activated ? "Subscription activated & quota reset to 10" : "Payment marked failed"}`);
      await refreshAll();
    } catch (err) {
      addLog(`Webhook (${mode}) response: ${err instanceof Error ? err.message : "Error"}`);
    }
  };

  const toggleProvider = async (providerCode: string, isActive: boolean) => {
    try {
      await api.adminRequest("/api/test-tools/toggle-provider", adminKey, { providerCode, isActive });
      addLog(`${providerCode} set to ${isActive ? "Active" : "Inactive"}.`);
      await refreshAll();
    } catch (err) {
      addLog(`Toggle error: ${err instanceof Error ? err.message : "Failed"}`);
    }
  };

  const retryAllocation = async (leadId: string) => {
    try {
      const res = await api.adminRequest<{ allocated: boolean }>(`/api/test-tools/retry-allocation/${leadId}`, adminKey);
      addLog(`Retry allocation for ${leadId}: ${res.allocated ? "Allocated!" : "Still pending"}`);
      await refreshAll();
    } catch (err) {
      addLog(`Retry allocation error: ${err instanceof Error ? err.message : "Failed"}`);
    }
  };

  const retryNotification = async (id: string) => {
    try {
      await api.retryNotification(id);
      addLog(`Notification ${id} retried and sent.`);
      await refreshAll();
    } catch (err) {
      addLog(`Retry notification error: ${err instanceof Error ? err.message : "Failed"}`);
    }
  };

  return {
    adminKey, setAdminKey, verified, verifyKey, providers, pendingLeads, failedNotifs, payments, webhookEvents,
    lastOrderId, setLastOrderId, logs, generateLeads, subscribeProvider, simulateWebhook,
    toggleProvider, retryAllocation, retryNotification,
  };
}
