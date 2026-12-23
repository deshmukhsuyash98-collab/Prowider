"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { api } from "@/lib/api";
import { EnquiryFields } from "./EnquiryFields";
import { EnquiryResult } from "./EnquiryResult";

const INITIAL = { customerName: "", countryCode: "+91", mobileNumber: "", city: "", serviceCode: "", description: "" };

export function EnquiryForm() {
  const [values, setValues] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ allocated: boolean; providers: string[]; pendingReason?: string | null } | null>(null);

  const onChange = (field: string, value: string) => setValues((p) => ({ ...p, [field]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!values.customerName.trim() || values.mobileNumber.length !== 10 || !values.city.trim() || !values.serviceCode || !values.description.trim()) {
      setError("Please fill in all fields, enter a 10-digit mobile number, and select a service.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...values, mobileNumber: `${values.countryCode}${values.mobileNumber}` };
      const res = await api.submitLead(payload);
      const providers = (res.assignments as Array<{ providerCode: string }>).map((a) => a.providerCode);
      setResult({ allocated: res.allocated, providers, pendingReason: res.lead.pendingReason });
      setValues(INITIAL);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit enquiry");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="chai-card space-y-5 p-6 sm:p-7">
      <EnquiryFields values={values} onChange={onChange} />
      <EnquiryResult error={error} result={result} />
      <button type="submit" disabled={submitting} className="chai-btn-solid inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm disabled:opacity-50">
        <Send className="h-4 w-4" />
        {submitting ? "Submitting and distributing..." : "Submit service enquiry"}
      </button>
    </form>
  );
}
