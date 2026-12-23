import { useState } from "react";
import { CheckCircle2, Copy, CreditCard, ShieldAlert, XCircle } from "lucide-react";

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
    <div className="chai-card p-5 space-y-4">
      <h2 className="flex items-center gap-2 font-montserrat text-base font-semibold text-slate-900">
        <CreditCard className="h-4 w-4 text-emerald-500" /> Subscription & Webhook Simulation
      </h2>
      <div className="flex flex-wrap items-center gap-2">
        <select value={providerCode} onChange={(e) => setProviderCode(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-orange-400 focus:outline-none">
          {Array.from({ length: 8 }, (_, i) => `provider-${i + 1}`).map((c) => (
            <option key={c} value={c}>{c.replace("provider-", "Provider ")}</option>
          ))}
        </select>
        <button disabled={disabled} onClick={() => onSubscribe(providerCode)} className="chai-btn-solid px-3.5 py-1.5 text-xs disabled:opacity-40">1. Request Subscription</button>
      </div>
      <input value={lastOrderId} onChange={(e) => onOrderChange(e.target.value)} placeholder="Gateway Order ID" className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono focus:border-orange-400 focus:outline-none" />
      <div className="flex flex-wrap gap-2">
        <button disabled={disabled} onClick={() => onSimulate("success")} className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 px-3 py-1.5 font-montserrat text-xs font-semibold text-emerald-600 disabled:opacity-40"><CheckCircle2 className="h-3.5 w-3.5" />Success</button>
        <button disabled={disabled} onClick={() => onSimulate("failed")} className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-amber-500/40 px-3 py-1.5 font-montserrat text-xs font-semibold text-amber-600 disabled:opacity-40"><XCircle className="h-3.5 w-3.5" />Failed</button>
        <button disabled={disabled} onClick={() => onSimulate("duplicate")} className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-slate-400/40 px-3 py-1.5 font-montserrat text-xs font-semibold text-slate-600 disabled:opacity-40"><Copy className="h-3.5 w-3.5" />Duplicate</button>
        <button disabled={disabled} onClick={() => onSimulate("invalid")} className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-rose-500/40 px-3 py-1.5 font-montserrat text-xs font-semibold text-rose-600 disabled:opacity-40"><ShieldAlert className="h-3.5 w-3.5" />Invalid Sig</button>
      </div>
    </div>
  );
}
