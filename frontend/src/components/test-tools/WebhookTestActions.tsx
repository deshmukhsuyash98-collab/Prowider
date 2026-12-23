"use client";

import { useState } from "react";

interface Props {
  disabled: boolean;
  lastOrderId: string;
  onOrderChange: (id: string) => void;
  onSubscribe: (providerCode: string) => void;
  onSimulate: (mode: "success" | "failed" | "duplicate" | "invalid") => void;
}

export function WebhookTestActions({ disabled, lastOrderId, onOrderChange, onSubscribe, onSimulate }: Props) {
  const [providerCode, setProviderCode] = useState("provider-1");

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
      <h2 className="text-base font-semibold text-slate-900">Subscription & Webhook Simulation</h2>
      <div className="flex flex-wrap items-center gap-2">
        <select value={providerCode} onChange={(e) => setProviderCode(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
          {Array.from({ length: 8 }, (_, i) => `provider-${i + 1}`).map((c) => (
            <option key={c} value={c}>{c.replace("provider-", "Provider ")}</option>
          ))}
        </select>
        <button disabled={disabled} onClick={() => onSubscribe(providerCode)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40">
          1. Request Subscription
        </button>
      </div>
      <input value={lastOrderId} onChange={(e) => onOrderChange(e.target.value)} placeholder="Gateway Order ID" className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono" />
      <div className="flex flex-wrap gap-2">
        <button disabled={disabled} onClick={() => onSimulate("success")} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40">Simulate Success</button>
        <button disabled={disabled} onClick={() => onSimulate("failed")} className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40">Simulate Failed</button>
        <button disabled={disabled} onClick={() => onSimulate("duplicate")} className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40">Trigger Duplicate</button>
        <button disabled={disabled} onClick={() => onSimulate("invalid")} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40">Invalid Signature</button>
      </div>
    </div>
  );
}
