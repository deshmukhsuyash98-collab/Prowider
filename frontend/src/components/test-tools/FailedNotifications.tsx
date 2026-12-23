import type { NotificationItem } from "@/lib/types";

interface Props {
  notifications: NotificationItem[];
  disabled: boolean;
  onRetry: (id: string) => void;
}

export function FailedNotifications({ notifications, disabled, onRetry }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
      <h2 className="text-base font-semibold text-slate-900">Failed Notifications ({notifications.length})</h2>
      {notifications.length === 0 ? (
        <p className="text-xs text-slate-500">No failed notifications.</p>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div key={n._id} className="flex items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs">
              <div>
                <p className="font-semibold text-slate-900">{n.providerCode} • {n.leadId?.customerName || "Lead"}</p>
                <p className="text-rose-800">{n.errorMessage} (Attempts: {n.attempts})</p>
              </div>
              <button disabled={disabled} onClick={() => onRetry(n._id)} className="rounded bg-rose-600 px-2.5 py-1 font-medium text-white disabled:opacity-40">
                Retry Email
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
