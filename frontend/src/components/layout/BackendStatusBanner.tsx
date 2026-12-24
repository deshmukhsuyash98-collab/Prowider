"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export function BackendStatusBanner() {
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    const showDelay = setTimeout(() => active && setWaiting(true), 700);

    async function check() {
      try {
        const res = await fetch("/api/health", { cache: "no-store" });
        if (res.ok) {
          clearTimeout(showDelay);
          if (active) setWaiting(false);
          return;
        }
      } catch { /* backend waking up */ }
      if (active) {
        setWaiting(true);
        timer = setTimeout(check, 3000);
      }
    }

    check();
    return () => { active = false; clearTimeout(showDelay); clearTimeout(timer); };
  }, []);

  if (!waiting) return null;

  return (
    <div className="animate-pop border-b border-amber-500/30 bg-amber-500/10 px-6 py-2.5 text-center text-xs font-medium text-amber-700">
      <span className="inline-flex items-center gap-2">
        <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-600" />
        Backend server is starting up (Render free tier cold start may take ~30s). This banner will disappear automatically once ready.
      </span>
    </div>
  );
}
