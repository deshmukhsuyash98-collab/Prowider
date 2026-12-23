"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";

interface ToastItem { id: number; message: string; tone: "info" | "success" }
const ToastCtx = createContext<(msg: string, tone?: "info" | "success") => void>(() => {});

export function useToast() {
  return useContext(ToastCtx);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = useCallback((message: string, tone: "info" | "success" = "info") => {
    const id = Date.now() + Math.random();
    setToasts((p) => [...p.slice(-2), { id, message, tone }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="animate-pop pointer-events-auto chai-card flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-900">
            {t.tone === "success" ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Info className="h-4 w-4 text-amber-500" />}
            <span>{t.message}</span>
            <button type="button" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))} className="text-slate-400 hover:text-slate-700">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
