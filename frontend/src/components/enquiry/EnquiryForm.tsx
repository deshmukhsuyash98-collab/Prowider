"use client";

import { useState } from "react";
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
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <EnquiryFields values={values} onChange={onChange} />
      <EnquiryResult error={error} result={result} />
      <button type="submit" disabled={submitting} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50">
        {submitting ? "Submitting & Distributing..." : "Submit Service Enquiry"}
      </button>
    </form>
  );
}
