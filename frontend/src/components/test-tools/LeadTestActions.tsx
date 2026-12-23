"use client";

import { useState } from "react";

interface Props {
  disabled: boolean;
  onGenerate: (count: number, serviceCode: string, failNotif: boolean) => void;
}

export function LeadTestActions({ disabled, onGenerate }: Props) {
  const [serviceCode, setServiceCode] = useState("service-1");
  const [failNotif, setFailNotif] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
      <h2 className="text-base font-semibold text-slate-900">Lead & Concurrency Testing</h2>
      <div className="flex flex-wrap items-center gap-3">
        <select value={serviceCode} onChange={(e) => setServiceCode(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
          <option value="service-1">Service 1</option>
          <option value="service-2">Service 2</option>
          <option value="service-3">Service 3</option>
        </select>
        <label className="flex items-center gap-2 text-xs text-slate-700">
          <input type="checkbox" checked={failNotif} onChange={(e) => setFailNotif(e.target.checked)} />
          Simulate email failure
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled={disabled} onClick={() => onGenerate(1, serviceCode, failNotif)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40">
          Generate 1 Lead
        </button>
        <button disabled={disabled} onClick={() => onGenerate(10, serviceCode, failNotif)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40">
          Generate 10 Simultaneous
        </button>
        <button disabled={disabled} onClick={() => onGenerate(20, serviceCode, failNotif)} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40">
          Generate 20 Simultaneous
        </button>
      </div>
    </div>
  );
}
