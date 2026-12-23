import { useState } from "react";
import { FlaskConical, Zap } from "lucide-react";

interface Props {
  disabled: boolean;
  onGenerate: (count: number, serviceCode: string, failNotif: boolean) => void;
}

export function LeadTestActions({ disabled, onGenerate }: Props) {
  const [serviceCode, setServiceCode] = useState("service-1");
  const [failNotif, setFailNotif] = useState(false);

  return (
    <div className="chai-card p-5 space-y-4">
      <h2 className="flex items-center gap-2 font-montserrat text-base font-semibold text-slate-900">
        <FlaskConical className="h-4 w-4 text-amber-500" /> Lead & Concurrency Testing
      </h2>
      <div className="flex flex-wrap items-center gap-3">
        <select value={serviceCode} onChange={(e) => setServiceCode(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-orange-400 focus:outline-none">
          <option value="service-1">Service 1</option>
          <option value="service-2">Service 2</option>
          <option value="service-3">Service 3</option>
        </select>
        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input type="checkbox" checked={failNotif} onChange={(e) => setFailNotif(e.target.checked)} />
          Simulate email failure
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled={disabled} onClick={() => onGenerate(1, serviceCode, failNotif)} className="chai-btn-outline btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs disabled:opacity-40"><Zap className="h-3.5 w-3.5" />1 Lead</button>
        <button disabled={disabled} onClick={() => onGenerate(10, serviceCode, failNotif)} className="chai-btn-outline btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs disabled:opacity-40"><Zap className="h-3.5 w-3.5" />10 Simultaneous</button>
        <button disabled={disabled} onClick={() => onGenerate(20, serviceCode, failNotif)} className="chai-btn-solid inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs disabled:opacity-40"><Zap className="h-3.5 w-3.5" />20 Simultaneous</button>
      </div>
    </div>
  );
}
