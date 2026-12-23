interface StatusBadgeProps {
  label: string;
  tone?: "green" | "amber" | "red" | "indigo" | "slate";
}

const TONES = {
  green: "text-emerald-600 border-emerald-500/35",
  amber: "text-amber-600 border-amber-500/35",
  red: "text-rose-600 border-rose-500/35",
  indigo: "text-indigo-500 border-indigo-500/35",
  slate: "text-slate-600 border-slate-400/35",
};

export function StatusBadge({ label, tone = "slate" }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border bg-transparent px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${TONES[tone]}`}>
      {label}
    </span>
  );
}
