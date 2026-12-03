"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

/** "⋯" menu for a table row. Keyboard: Enter/Space opens, Escape closes, arrows move. */
export function RowMenu({ label, items }: { label: string; items: { label: string; icon?: React.ElementType; onSelect: () => void; danger?: boolean }[] }) {
  const [pos, setPos] = useState<{ top: number; right: number; up: boolean } | null>(null);
  const open = pos !== null;
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(open) : v;
    if (!next || !btn.current) return setPos(null);
    // Fixed position so the menu is never clipped by the table's scroll container.
    const r = btn.current.getBoundingClientRect();
    const up = window.innerHeight - r.bottom < 40 * items.length + 24;
    setPos({ top: up ? r.top - 6 : r.bottom + 6, right: window.innerWidth - r.right, up });
  };
  useEffect(() => {
    if (!open) return;
    ref.current?.querySelector<HTMLButtonElement>("[role=menuitem]")?.focus({ preventScroll: true });
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setPos(null);
    const dismiss = () => setPos(null);
    document.addEventListener("mousedown", close);
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [open]);
  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      btn.current?.focus();
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const els = [...(ref.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]") ?? [])];
      const i = els.indexOf(document.activeElement as HTMLButtonElement);
      els[(i + (e.key === "ArrowDown" ? 1 : -1) + els.length) % els.length]?.focus();
    }
  }
  return (
    <div ref={ref} className="relative" onClick={(e) => e.stopPropagation()} onKeyDown={onKey}>
      <button
        ref={btn}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn("rounded-md p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-paper", open && "bg-white/[0.08] text-paper")}
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div role="menu" style={{ top: pos.top, right: pos.right, transform: pos.up ? "translateY(-100%)" : undefined }} className="animate-pop fixed z-50 w-52 overflow-hidden rounded-lg border border-white/10 bg-night-800 p-1 shadow-2xl">
          {items.map((it) => (
            <button
              key={it.label}
              role="menuitem"
              type="button"
              onClick={() => {
                setOpen(false);
                it.onSelect();
              }}
              className={cn("flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[13px] outline-none hover:bg-white/[0.06] focus:bg-white/[0.06]", it.danger ? "text-rose-300" : "text-slate-200")}
            >
              {it.icon && <it.icon className="h-3.5 w-3.5 text-slate-400" />}
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
