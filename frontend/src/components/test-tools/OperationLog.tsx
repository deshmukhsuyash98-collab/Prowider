export function OperationLog({ logs }: { logs: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100 shadow-sm space-y-2">
      <h2 className="text-sm font-semibold">Operation Results Log</h2>
      {logs.length === 0 ? (
        <p className="text-xs text-slate-400">Run a test action above to see live results.</p>
      ) : (
        <ul className="max-h-48 space-y-1 overflow-y-auto font-mono text-xs text-emerald-300">
          {logs.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
