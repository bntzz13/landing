"use client";

import { useEffect, useId, useRef } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, X, Search, Inbox } from "lucide-react";
import { cn } from "@/lib/cn";
import type { DocStatus, IncidentStatus, InvoiceStatus, Priority } from "@/features/ops/domain/types";

/* ---------------- Status visuals (label + dot: never color alone) ---------------- */

export const invoiceStatusTone: Record<InvoiceStatus, string> = {
  received: "text-slate-300 bg-white/[0.06] border-white/10 [--dot:var(--color-slate-400)]",
  inReview: "text-sky-300 bg-sky-400/10 border-sky-400/20 [--dot:var(--color-sky-400)]",
  docsPending: "text-amber-300 bg-amber-400/10 border-amber-400/20 [--dot:var(--color-amber-400)]",
  issueDetected: "text-orange-300 bg-orange-400/10 border-orange-400/25 [--dot:#fb923c]",
  submitted: "text-violet-300 bg-violet-500/12 border-violet-500/25 [--dot:var(--color-violet-400)]",
  accepted: "text-teal-300 bg-teal-500/10 border-teal-500/25 [--dot:var(--color-teal-400)]",
  rejected: "text-rose-300 bg-rose-400/10 border-rose-400/25 [--dot:var(--color-rose-400)]",
  closed: "text-slate-400 bg-white/[0.03] border-white/[0.08] [--dot:var(--color-slate-500)]",
};
/** Chart fill per status (validated categorical steps for the dark surface + neutrals). */
export const invoiceStatusFill: Record<InvoiceStatus, string> = {
  received: "#6C7596",
  inReview: "#4A8FE6",
  docsPending: "#C98C25",
  issueDetected: "#D9733A",
  submitted: "#795BFF",
  accepted: "#14A08D",
  rejected: "#E2526C",
  closed: "#4F587A",
};
export const docStatusTone: Record<DocStatus, string> = {
  missing: "text-rose-300 bg-rose-400/10 border-rose-400/25 [--dot:var(--color-rose-400)]",
  pending: "text-amber-300 bg-amber-400/10 border-amber-400/20 [--dot:var(--color-amber-400)]",
  validated: "text-teal-300 bg-teal-500/10 border-teal-500/25 [--dot:var(--color-teal-400)]",
};
export const incidentStatusTone: Record<IncidentStatus, string> = {
  open: "text-rose-300 bg-rose-400/10 border-rose-400/25 [--dot:var(--color-rose-400)]",
  inProgress: "text-sky-300 bg-sky-400/10 border-sky-400/20 [--dot:var(--color-sky-400)]",
  waitingClient: "text-amber-300 bg-amber-400/10 border-amber-400/20 [--dot:var(--color-amber-400)]",
  resolved: "text-teal-300 bg-teal-500/10 border-teal-500/25 [--dot:var(--color-teal-400)]",
};
export const priorityTone: Record<Priority, string> = {
  low: "text-slate-400",
  medium: "text-sky-300",
  high: "text-amber-300",
  critical: "text-rose-300",
};

export function Badge({ tone, children, className }: { tone: string; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11.5px] font-medium", tone, className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--dot)]" aria-hidden />
      {children}
    </span>
  );
}

export function PriorityLabel({ p, label }: { p: Priority; label: string }) {
  const bars = { low: 1, medium: 2, high: 3, critical: 4 }[p];
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap text-[13px]", priorityTone[p])}>
      <span className="flex items-end gap-[2px]" aria-hidden>
        {[1, 2, 3, 4].map((b) => (
          <span key={b} className={cn("w-[3px] rounded-sm", b <= bars ? "bg-current" : "bg-white/10")} style={{ height: 4 + b * 2 }} />
        ))}
      </span>
      {label}
    </span>
  );
}

/* ---------------- Layout ---------------- */

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold tracking-tight text-paper sm:text-[1.75rem]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ title, desc, actions, children, className, bodyClass }: { title?: React.ReactNode; desc?: string; actions?: React.ReactNode; children: React.ReactNode; className?: string; bodyClass?: string }) {
  return (
    <section className={cn("min-w-0 rounded-xl border border-white/[0.07] bg-night-850/80", className)}>
      {(title || actions) && (
        <header className="flex items-start justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
          <div className="min-w-0">
            {title && <h2 className="font-display text-[15px] font-semibold text-paper">{title}</h2>}
            {desc && <p className="mt-0.5 text-xs text-slate-400">{desc}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={bodyClass ?? "p-5"}>{children}</div>
    </section>
  );
}

export function EmptyState({ text, action }: { text: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-500">
        <Inbox className="h-5 w-5" />
      </span>
      <p className="max-w-sm text-sm text-slate-400">{text}</p>
      {action}
    </div>
  );
}

/* ---------------- Inputs ---------------- */

export function SearchInput({ value, onChange, placeholder, className }: { value: string; onChange: (v: string) => void; placeholder: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="field h-9 py-0 pl-9 pr-3 text-[13px]" />
    </div>
  );
}

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238e97b5' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

export function Select({ value, onChange, options, label, className, size = "sm", id }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; label: string; className?: string; size?: "sm" | "md"; id?: string }) {
  return (
    <select
      id={id}
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn("field cursor-pointer appearance-none bg-[length:14px] bg-[right_10px_center] bg-no-repeat pr-8", size === "sm" ? "h-9 py-0 text-[13px]" : "", className)}
      style={{ backgroundImage: chevron }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Field({ label, error, hint, children, htmlFor, className }: { label: string; error?: string; hint?: string; children: React.ReactNode; htmlFor?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-slate-200">
        {label}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-rose-400">{error}</p> : hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors", checked ? "bg-violet-500" : "bg-white/15")}
    >
      <span className={cn("inline-block h-4 w-4 rounded-full bg-white shadow transition-transform", checked ? "translate-x-[18px]" : "translate-x-0.5")} />
    </button>
  );
}

/* ---------------- Overlays ---------------- */

function useOverlay(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => {
      const first = panel.current?.querySelector<HTMLElement>("[data-autofocus], input, select, textarea, button:not([data-close])");
      first?.focus();
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
        else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [open, onClose]);
  return panel;
}

export function Modal({ open, onClose, title, children, footer, closeLabel, size = "md" }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; footer?: React.ReactNode; closeLabel: string; size?: "sm" | "md" | "lg" }) {
  const panel = useOverlay(open, onClose);
  const id = useId();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <div className="animate-fade absolute inset-0 bg-night-950/75 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className={cn(
          "animate-pop relative flex max-h-[92dvh] w-full flex-col rounded-t-2xl border border-white/10 bg-night-850 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] sm:rounded-2xl",
          size === "sm" ? "sm:max-w-md" : size === "lg" ? "sm:max-w-3xl" : "sm:max-w-xl",
        )}
      >
        <header className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 id={id} className="font-display text-base font-semibold text-paper">{title}</h2>
          <button data-close onClick={onClose} aria-label={closeLabel} className="-mr-1 rounded-md p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-paper">
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="overflow-y-auto px-5 py-5">{children}</div>
        {footer && <footer className="flex flex-col-reverse gap-2 border-t border-white/[0.07] px-5 py-4 sm:flex-row sm:justify-end">{footer}</footer>}
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, title, subtitle, children, footer, closeLabel, wide }: { open: boolean; onClose: () => void; title: string; subtitle?: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode; closeLabel: string; wide?: boolean }) {
  const panel = useOverlay(open, onClose);
  const id = useId();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]">
      <div className="animate-fade absolute inset-0 bg-night-950/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={id} className={cn("animate-slide-in-right absolute inset-y-0 right-0 flex w-full flex-col border-l border-white/10 bg-night-850 shadow-2xl", wide ? "max-w-2xl" : "max-w-lg")}>
        <header className="flex items-start justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
          <div className="min-w-0">
            <h2 id={id} className="truncate font-display text-base font-semibold text-paper">{title}</h2>
            {subtitle && <div className="mt-1 text-xs text-slate-400">{subtitle}</div>}
          </div>
          <button data-close onClick={onClose} aria-label={closeLabel} className="-mr-1 rounded-md p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-paper">
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-white/[0.07] px-5 py-4">{footer}</footer>}
      </div>
    </div>
  );
}

/* ---------------- Tables ---------------- */

export type SortDir = "asc" | "desc";

export function SortHeader({ label, active, dir, onClick, align = "left", sortLabel }: { label: string; active: boolean; dir: SortDir; onClick: () => void; align?: "left" | "right"; sortLabel: string }) {
  const Icon = !active ? ArrowUpDown : dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th scope="col" aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"} className={cn("whitespace-nowrap px-4 py-3 font-medium", align === "right" && "text-right")}>
      <button onClick={onClick} title={sortLabel} className={cn("group inline-flex items-center gap-1.5 rounded transition-colors hover:text-paper", active && "text-paper", align === "right" && "flex-row-reverse")}>
        {label}
        <Icon className={cn("h-3.5 w-3.5", active ? "text-violet-300" : "text-slate-600 group-hover:text-slate-400")} />
      </button>
    </th>
  );
}

export const thClass = "whitespace-nowrap px-4 py-3 font-medium";
export const tableHeadClass = "sticky top-0 z-[1] border-b border-white/[0.07] bg-night-850 text-left text-[11.5px] uppercase tracking-[0.06em] text-slate-400";

export function Pagination({ page, total, onPage, labels }: { page: number; total: number; onPage: (p: number) => void; labels: { page: string; previous: string; next: string } }) {
  if (total <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 text-[13px] text-slate-400">
      <span>{labels.page.replace("{p}", String(page)).replace("{t}", String(total))}</span>
      <div className="flex gap-1">
        <button onClick={() => onPage(page - 1)} disabled={page <= 1} aria-label={labels.previous} className="rounded-md border border-white/10 p-1.5 hover:bg-white/[0.06] disabled:opacity-40">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button onClick={() => onPage(page + 1)} disabled={page >= total} aria-label={labels.next} className="rounded-md border border-white/10 p-1.5 hover:bg-white/[0.06] disabled:opacity-40">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/** Generic client-side sorting helper. */
export function sortBy<T>(rows: T[], get: (r: T) => string | number, dir: SortDir) {
  return [...rows].sort((a, b) => {
    const x = get(a), y = get(b);
    const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: "base" });
    return dir === "asc" ? c : -c;
  });
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/40 to-teal-500/30 text-[10px] font-semibold text-paper ring-1 ring-white/10", className)} aria-hidden>
      {initials}
    </span>
  );
}
