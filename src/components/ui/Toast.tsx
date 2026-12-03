"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "success" | "info" | "warning";
interface ToastItem { id: number; message: string; tone: Tone }
interface ToastCtx { notify: (message: string, tone?: Tone) => void; setDuration: (ms: number) => void }

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children, closeLabel }: { children: React.ReactNode; closeLabel: string }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const duration = useRef(4000);
  const seq = useRef(0);
  const dismiss = useCallback((id: number) => setItems((p) => p.filter((t) => t.id !== id)), []);
  const notify = useCallback(
    (message: string, tone: Tone = "success") => {
      const id = ++seq.current;
      setItems((p) => [...p.slice(-3), { id, message, tone }]);
      setTimeout(() => dismiss(id), duration.current);
    },
    [dismiss],
  );
  const setDuration = useCallback((ms: number) => (duration.current = ms), []);
  const icon = { success: CheckCircle2, info: Info, warning: AlertTriangle };
  const color = { success: "text-teal-400", info: "text-sky-400", warning: "text-amber-400" };
  return (
    <Ctx.Provider value={{ notify, setDuration }}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
        {items.map((t) => {
          const Icon = icon[t.tone];
          return (
            <div key={t.id} className="animate-pop pointer-events-auto flex items-start gap-3 rounded-xl border border-white/10 bg-night-800/95 px-4 py-3 text-sm text-paper shadow-[0_16px_48px_-12px_rgba(0,0,0,0.7)] backdrop-blur-lg">
              <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", color[t.tone])} />
              <p className="flex-1 leading-snug">{t.message}</p>
              <button onClick={() => dismiss(t.id)} aria-label={closeLabel} className="-m-1 rounded p-1 text-slate-400 hover:text-paper">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast outside ToastProvider");
  return c;
}
