async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    cache: "no-store",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getServices: () => request<{ services: import("./types").ServiceItem[] }>("/api/services"),
  submitLead: (body: Record<string, unknown>) =>
    request<{ lead: import("./types").LeadItemData; allocated: boolean; assignments: unknown[]; notifications: unknown[] }>(
      "/api/leads",
      { method: "POST", body: JSON.stringify(body) }
    ),
  getLeads: (status?: string) =>
    request<{ leads: import("./types").LeadItemData[] }>(`/api/leads${status ? `?status=${status}` : ""}`),
  getProviders: (params: { search?: string; service?: string; page?: number; limit?: number }) => {
    const q = new URLSearchParams();
    if (params.search) q.set("search", params.search);
    if (params.service) q.set("service", params.service);
    if (params.page) q.set("page", String(params.page));
    if (params.limit) q.set("limit", String(params.limit));
    return request<{ providers: import("./types").ProviderData[] }>(`/api/providers?${q.toString()}`);
  },
  subscribe: (providerCode: string) =>
    request<{ payment: import("./types").PaymentItem }>("/api/subscribe", {
      method: "POST",
      body: JSON.stringify({ providerCode }),
    }),
  getPayments: () => request<{ payments: import("./types").PaymentItem[]; webhookEvents: unknown[] }>("/api/payments"),
  getNotifications: (status?: string) =>
    request<{ notifications: import("./types").NotificationItem[] }>(
      `/api/notifications${status ? `?status=${status}` : ""}`
    ),
  retryNotification: (id: string) =>
    request<{ message: string }>(`/api/notifications/${id}/retry`, { method: "POST" }),
  adminRequest: <T>(path: string, adminKey: string, body?: Record<string, unknown>) =>
    request<T>(path, {
      method: "POST",
      headers: { "x-test-admin-key": adminKey },
      body: body ? JSON.stringify(body) : undefined,
    }),
};
