import type { PaymentItem } from "@/lib/types";
import { StatusBadge } from "@/components/layout/StatusBadge";

interface WebhookEventItem {
  _id: string;
  eventId: string;
  eventType: string;
  gatewayOrderId?: string;
  status: string;
  createdAt: string;
}

interface Props {
  payments: PaymentItem[];
  webhookEvents: WebhookEventItem[];
}

export function PaymentHistory({ payments, webhookEvents }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-base font-semibold text-slate-900">Payment Records ({payments.length})</h2>
        <div className="max-h-48 space-y-2 overflow-y-auto text-xs">
          {payments.length === 0 ? <p className="text-slate-500">No payments yet.</p> : payments.map((p) => (
            <div key={p._id} className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5">
              <div>
                <p className="font-semibold text-slate-900">{p.providerCode} • ₹{p.amount}</p>
                <p className="font-mono text-[11px] text-slate-500">{p.gatewayOrderId}</p>
              </div>
              <StatusBadge label={p.status} tone={p.status === "succeeded" ? "green" : p.status === "failed" ? "red" : "amber"} />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-base font-semibold text-slate-900">Webhook Event History ({webhookEvents.length})</h2>
        <div className="max-h-48 space-y-2 overflow-y-auto text-xs">
          {webhookEvents.length === 0 ? <p className="text-slate-500">No webhook events yet.</p> : webhookEvents.map((ev) => (
            <div key={ev._id} className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5">
              <div>
                <p className="font-semibold text-slate-900">{ev.eventType}</p>
                <p className="font-mono text-[11px] text-slate-500">{ev.eventId}</p>
              </div>
              <StatusBadge label={ev.status} tone={ev.status === "processed" ? "green" : ev.status === "failed_payment" ? "red" : "slate"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
