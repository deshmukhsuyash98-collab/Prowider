import { KeyRound, ShieldCheck } from "lucide-react";

interface Props {
  adminKey: string;
  verified: boolean;
  onChange: (v: string) => void;
  onVerify: () => void;
}

export function AdminAuthBar({ adminKey, verified, onChange, onVerify }: Props) {
  return (
    <div className="chai-card flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        {verified ? <ShieldCheck className="h-5 w-5 text-emerald-500 transition-transform duration-300 scale-110" /> : <KeyRound className="h-5 w-5 text-amber-500" />}
        <span>{verified ? "Admin Test Panel Unlocked" : "Protected Test Panel, Verify Admin Key"}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="password"
          value={adminKey}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter admin test key"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-orange-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={onVerify}
          title={verified ? "Click to lock" : "Click to unlock"}
          aria-label={verified ? "Lock test panel" : "Unlock test panel"}
          className={`btn-tactile inline-flex h-9 w-10 items-center justify-center rounded-lg border transition-all duration-300 ${
            verified ? "border-emerald-500/45 bg-emerald-500/10 text-emerald-500" : "chai-nav-active border-transparent"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 overflow-visible">
            <path
              d="M7 11V7a5 5 0 0 1 10 0v4"
              style={{ transformOrigin: "7px 11px", transition: "transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1)" }}
              className={verified ? "-translate-y-[3px] -rotate-[24deg]" : "translate-y-0 rotate-0"}
            />
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <circle cx="12" cy="16.5" r="1.2" fill="currentColor" stroke="none" className="transition-opacity duration-200" />
          </svg>
        </button>
      </div>
    </div>
  );
}
