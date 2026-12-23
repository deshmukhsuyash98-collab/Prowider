import { Terminal } from "lucide-react";

export function OperationLog({ logs }: { logs: string[] }) {
  return (
    <div className="chai-card p-5 space-y-3">
      <h2 className="flex items-center gap-2 font-montserrat text-base font-semibold text-slate-900">
        <Terminal className="h-4 w-4 text-indigo-600" />
        Operation Results Log
      </h2>
      <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500">Run a test action above to see live results.</p>
        ) : (
          <ul className="max-h-48 space-y-1.5 overflow-y-auto font-mono text-xs text-emerald-700">
            {logs.map((entry, idx) => (
              <li key={idx} className="leading-relaxed">{entry}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
