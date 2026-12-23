import { MailWarning, RotateCcw } from "lucide-react";
import type { NotificationItem } from "@/lib/types";

interface Props {
  notifications: NotificationItem[];
  disabled: boolean;
  onRetry: (id: string) => void;
}

export function FailedNotifications({ notifications, disabled, onRetry }: Props) {
  return (
    <div className="chai-card p-5 space-y-3">
      <h2 className="flex items-center gap-2 font-montserrat text-base font-semibold text-slate-900">
        <MailWarning className="h-4 w-4 text-rose-500" /> Failed Notifications ({notifications.length})
      </h2>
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
              <button disabled={disabled} onClick={() => onRetry(n._id)} className="btn-tactile inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white disabled:opacity-40">
                <RotateCcw className="h-3 w-3" /> Retry Email
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
