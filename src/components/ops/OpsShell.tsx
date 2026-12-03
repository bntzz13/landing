"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3, Settings, Menu, X, ArrowLeft, RotateCcw, FlaskConical } from "lucide-react";
import { AntebicSymbol } from "@/components/brand/Logo";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { buttonClass } from "@/components/ui/button";
import { useOps } from "@/features/ops/state/OpsProvider";
import { opsBase, pageHref } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Avatar, Modal } from "./ui";

export function OpsShell({ children }: { children: React.ReactNode }) {
  const { t, locale, state, index, resetDemo } = useOps();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const base = opsBase(locale);

  useEffect(() => setOpen(false), [pathname]);

  const openIncidents = state.incidents.filter((i) => i.status !== "resolved").length;
  const overdueFollowUps = state.followUps.filter((f) => index.invoices.get(f.invoiceId)?.status === "submitted" && f.nextFollowUp <= new Date().toISOString().slice(0, 10)).length;

  const groups = [
    {
      label: t.nav.sectionOps,
      items: [
        { href: base, label: t.nav.dashboard, icon: LayoutDashboard, exact: true },
        { href: `${base}/invoices`, label: t.nav.invoices, icon: FileText },
        { href: `${base}/documents`, label: t.nav.documents, icon: FolderOpen },
        { href: `${base}/incidents`, label: t.nav.incidents, icon: AlertTriangle, count: openIncidents },
        { href: `${base}/follow-up`, label: t.nav.followUp, icon: CalendarClock, count: overdueFollowUps },
      ],
    },
    {
      label: t.nav.sectionAnalysis,
      items: [
        { href: `${base}/reports`, label: t.nav.reports, icon: BarChart3 },
        { href: `${base}/settings`, label: t.nav.settings, icon: Settings },
      ],
    },
  ];
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));
  const me = index.users.get(state.settings.preferences.currentUserId);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <AntebicSymbol className="h-7 w-7" />
        <div className="leading-none">
          <p className="font-display text-[15px] font-extrabold tracking-[0.12em] text-paper">ANTEBIC</p>
          <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-slate-400">OPERATIONS</p>
        </div>
      </div>
      <nav aria-label={t.app.name} className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">{g.label}</p>
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const active = isActive(item.href, "exact" in item && item.exact);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] transition-colors",
                        active ? "bg-white/[0.07] text-paper" : "text-slate-400 hover:bg-white/[0.04] hover:text-paper",
                      )}
                    >
                      {active && <span className="absolute -left-3 top-1.5 bottom-1.5 w-[3px] rounded-r bg-gradient-to-b from-violet-500 to-teal-500" aria-hidden />}
                      <Icon className={cn("h-4 w-4", active ? "text-violet-300" : "text-slate-500 group-hover:text-slate-300")} strokeWidth={1.8} />
                      <span className="flex-1">{item.label}</span>
                      {"count" in item && !!item.count && (
                        <span className="rounded-full bg-white/[0.08] px-1.5 py-px text-[11px] tabular-nums text-slate-300">{item.count}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="space-y-3 border-t border-white/[0.06] p-4">
        <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] p-2.5">
          {me && <Avatar name={me.name} className="h-8 w-8 text-[11px]" />}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-paper">{me?.name}</p>
            <p className="truncate text-[11px] text-slate-500">{me ? t.role[me.role] : ""} · {t.app.signedInAs}</p>
          </div>
        </div>
        <Link href={pageHref(locale, "home")} className="flex items-center gap-2 px-1 text-[12.5px] text-slate-400 hover:text-paper">
          <ArrowLeft className="h-3.5 w-3.5" /> {t.app.backToSite}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-night-900">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-white/[0.06] bg-night-950 lg:block">{sidebar}</aside>

      {/* mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="animate-fade absolute inset-0 bg-night-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden />
          <aside className="animate-pop absolute inset-y-0 left-0 w-72 border-r border-white/10 bg-night-950">
            <button onClick={() => setOpen(false)} aria-label={t.common.close} className="absolute right-3 top-4 rounded-md p-1.5 text-slate-400 hover:text-paper">
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/[0.06] bg-night-900/85 px-4 backdrop-blur-xl sm:px-6">
          <button onClick={() => setOpen(true)} aria-label={t.app.menu} className="-ml-1 rounded-md p-2 text-slate-300 hover:bg-white/[0.06] lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <AntebicSymbol className="h-6 w-6 lg:hidden" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11.5px] font-medium text-amber-300" title={t.app.demoNotice}>
            <FlaskConical className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.app.demoBadge}</span>
            <span className="sm:hidden">Demo</span>
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden md:block">
              <button onClick={() => setConfirmReset(true)} className={buttonClass({ variant: "ghost", size: "sm" })}>
                <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDemo}
              </button>
            </span>
            <button onClick={() => setConfirmReset(true)} aria-label={t.app.resetDemo} title={t.app.resetDemo} className="rounded-md p-2 text-slate-400 hover:bg-white/[0.06] hover:text-paper md:hidden">
              <RotateCcw className="h-4 w-4" />
            </button>
            <LanguageSwitcher locale={locale} label={t.app.language} />
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
        <footer className="mx-auto max-w-[1400px] px-4 pb-8 text-[11.5px] text-slate-500 sm:px-6">{t.app.demoNotice}</footer>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={t.app.resetConfirmTitle}
        closeLabel={t.common.close}
        size="sm"
        footer={
          <>
            <button className={buttonClass({ variant: "secondary" })} onClick={() => setConfirmReset(false)}>{t.common.cancel}</button>
            <button className={buttonClass({ variant: "danger" })} onClick={() => { resetDemo(); setConfirmReset(false); }}>{t.app.resetDemo}</button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-slate-300">{t.app.resetConfirmText}</p>
      </Modal>
    </div>
  );
}
