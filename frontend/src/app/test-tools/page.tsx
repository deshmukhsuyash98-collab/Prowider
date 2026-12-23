"use client";

import { useTestTools } from "@/hooks/useTestTools";
import { AdminAuthBar } from "@/components/test-tools/AdminAuthBar";
import { LeadTestActions } from "@/components/test-tools/LeadTestActions";
import { WebhookTestActions } from "@/components/test-tools/WebhookTestActions";
import { QuotaOverview } from "@/components/test-tools/QuotaOverview";
import { PendingAllocations } from "@/components/test-tools/PendingAllocations";
import { FailedNotifications } from "@/components/test-tools/FailedNotifications";
import { PaymentHistory } from "@/components/test-tools/PaymentHistory";
import { OperationLog } from "@/components/test-tools/OperationLog";

export default function TestToolsPage() {
  const t = useTestTools();
  const locked = !t.verified;

  return (
    <div className="space-y-6 pt-2">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Testing and <span className="chai-highlight">recovery panel</span>
        </h1>
        <p className="text-sm text-slate-600">Test concurrent leads, webhook signatures, duplicate events, and retries.</p>
      </div>
      <AdminAuthBar adminKey={t.adminKey} verified={t.verified} onChange={t.setAdminKey} onVerify={t.verifyKey} />
      <div className="grid gap-5 lg:grid-cols-2">
        <LeadTestActions disabled={locked} onGenerate={t.generateLeads} />
        <WebhookTestActions disabled={locked} lastOrderId={t.lastOrderId} onOrderChange={t.setLastOrderId} onSubscribe={t.subscribeProvider} onSimulate={t.simulateWebhook} />
      </div>
      <QuotaOverview providers={t.providers} disabled={locked} onToggle={t.toggleProvider} />
      <div className="grid gap-5 lg:grid-cols-2">
        <PendingAllocations leads={t.pendingLeads} disabled={locked} onRetry={t.retryAllocation} />
        <FailedNotifications notifications={t.failedNotifs} disabled={locked} onRetry={t.retryNotification} />
      </div>
      <PaymentHistory payments={t.payments} webhookEvents={t.webhookEvents} />
      <OperationLog logs={t.logs} />
    </div>
  );
}

