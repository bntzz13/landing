"use client";

import { useEffect, useId, useRef } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, X, Search, Inbox } from "lucide-react";
import { cn } from "@/lib/cn";
import type { DocStatus, IncidentStatus, InvoiceStatus, Priority } from "@/features/ops/domain/types";

/* ---------------- Status visuals (label + dot: never color alone) ---------------- */

export const invoiceStatusTone: Record<InvoiceStatus, string> = {
  received: "bg-slate-300 text-night-950",
  inReview: "bg-sky-400 text-night-950",
  docsPending: "bg-amber-400 text-night-950",
  issueDetected: "bg-orange-400 text-night-950",
  submitted: "bg-violet-400 text-night-950",
  accepted: "bg-teal-400 text-night-950",
  rejected: "bg-rose-400 text-night-950",
  closed: "bg-slate-600 text-paper",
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
  missing: "bg-rose-400 text-night-950",
  pending: "bg-amber-400 text-night-950",
  validated: "bg-teal-400 text-night-950",
};
export const incidentStatusTone: Record<IncidentStatus, string> = {
  open: "bg-rose-400 text-night-950",
  inProgress: "bg-sky-400 text-night-950",
  waitingClient: "bg-amber-400 text-night-950",
  resolved: "bg-teal-400 text-night-950",
};
export const priorityTone: Record<Priority, string> = {
  low: "text-slate-400",
  medium: "text-sky-300",
  high: "text-amber-300",
  critical: "text-rose-300",
};

export function Badge({ tone, children, className }: { tone: string; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-md px-2 py-[3px] text-[11.5px] font-semibold leading-none", tone, className)}>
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

export function SortHeader({ label, active, dir, onClick, align = "left", sortLabel, className }: { label: string; active: boolean; dir: SortDir; onClick: () => void; align?: "left" | "right"; sortLabel: string; className?: string }) {
  const Icon = !active ? ArrowUpDown : dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th scope="col" aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"} className={cn("whitespace-nowrap px-4 py-3 font-medium", align === "right" && "text-right", className)}>
      <button onClick={onClick} title={sortLabel} className={cn("group inline-flex items-center gap-1.5 rounded transition-colors hover:text-paper", active && "text-paper", align === "right" && "flex-row-reverse")}>
        {label}
        <Icon className={cn("h-3.5 w-3.5", active ? "text-violet-300" : "text-slate-600 group-hover:text-slate-400")} />
      </button>
    </th>
  );
}

export const thClass = "whitespace-nowrap px-4 py-3 font-medium";
export const tableHeadClass = "sticky top-0 z-[1] border-b border-white/[0.07] bg-night-850 text-left text-[11.5px] uppercase tracking-[0.06em] text-slate-400";

export function Pagination({
  page,
  total,
  onPage,
  labels,
  count,
  pageSize,
}: {
  page: number;
  total: number;
  onPage: (p: number) => void;
  labels: { page: string; previous: string; next: string; showing: string };
  count: number;
  pageSize: number;
}) {
  if (count === 0) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, count);
  // Compact page list: 1 … p-1 p p+1 … N
  const nums: (number | "…")[] = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }
  const btn = "flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-[13px] tabular-nums";
  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 text-[13px] text-slate-400 sm:flex-row">
      <span>{labels.showing.replace("{from}", String(from)).replace("{to}", String(to)).replace("{n}", String(count))}</span>
      {total > 1 && (
        <nav aria-label={labels.page.replace("{p}", String(page)).replace("{t}", String(total))} className="flex items-center gap-1">
          <button onClick={() => onPage(page - 1)} disabled={page <= 1} aria-label={labels.previous} className={cn(btn, "border border-white/10 hover:bg-white/[0.06] disabled:opacity-40")}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          {nums.map((n, i) =>
            n === "…" ? (
              <span key={`e${i}`} className="px-1 text-slate-500" aria-hidden>…</span>
            ) : (
              <button key={n} onClick={() => onPage(n)} aria-current={n === page ? "page" : undefined} className={cn(btn, n === page ? "bg-violet-600 font-semibold text-white" : "text-slate-300 hover:bg-white/[0.06]")}>
                {n}
              </button>
            ),
          )}
          <button onClick={() => onPage(page + 1)} disabled={page >= total} aria-label={labels.next} className={cn(btn, "border border-white/10 hover:bg-white/[0.06] disabled:opacity-40")}>
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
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
