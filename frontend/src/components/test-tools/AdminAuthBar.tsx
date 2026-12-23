import { KeyRound, ShieldCheck } from "lucide-react";

interface Props {
  adminKey: string;
  verified: boolean;
  onChange: (v: string) => void;
  onVerify: () => void;
}

export function AdminAuthBar({ adminKey, verified, onChange, onVerify }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
        {verified ? <ShieldCheck className="h-5 w-5 text-emerald-600" /> : <KeyRound className="h-5 w-5 text-amber-600" />}
        <span>{verified ? "Admin Test Panel Unlocked" : "Protected Test Panel — Verify Admin Key"}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="password"
          value={adminKey}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter admin test key"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <button onClick={onVerify} className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-slate-800">
          Unlock
        </button>
      </div>
    </div>
  );
}
