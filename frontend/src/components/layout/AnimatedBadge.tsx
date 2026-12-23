export function AnimatedBadge({ text }: { text: string }) {
  return (
    <span className="relative inline-flex overflow-hidden rounded-full p-[1px] shadow-xs">
      <span className="motion-safe:animate-[spin_4s_linear_infinite] absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#f59e0b_0%,#4f46e5_50%,#f59e0b_100%)]" />
      <span className="relative inline-flex items-center gap-1.5 rounded-full bg-slate-950/90 px-3.5 py-1 text-xs font-semibold text-amber-200 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        {text}
      </span>
    </span>
  );
}
