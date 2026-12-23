export interface ServiceItem {
  _id: string;
  code: string;
  name: string;
  description: string;
}

export interface LeadItemData {
  assignmentId?: string;
  role?: "mandatory" | "rotating";
  assignedAt?: string;
  _id: string;
  customerName: string;
  mobileNumber: string;
  city: string;
  serviceCode: string;
  serviceName: string;
  description: string;
  allocationStatus?: "allocated" | "pending_allocation";
  pendingReason?: string | null;
  createdAt: string;
}

export interface ProviderData {
  _id: string;
  code: string;
  name: string;
  email: string;
  servicesOffered: string[];
  monthlyQuota: number;
  leadsUsed: number;
  remainingQuota: number;
  isActive: boolean;
  subscriptionStatus: "active" | "pending" | "inactive";
  leads: LeadItemData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaymentItem {
  _id: string;
  providerCode: string;
  amount: number;
  status: "pending" | "succeeded" | "failed";
  gatewayOrderId: string;
  createdAt: string;
}

export interface NotificationItem {
  _id: string;
  providerCode: string;
  providerEmail: string;
  status: "sent" | "failed";
  attempts: number;
  errorMessage?: string | null;
  leadId?: {
    customerName: string;
    mobileNumber: string;
    serviceName: string;
  };
}
