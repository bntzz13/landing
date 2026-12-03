"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3, Settings, Menu, X, ArrowLeft, RotateCcw, FlaskConical, MoreHorizontal } from "lucide-react";
import { AntebicLogo, AntebicSymbol } from "@/components/brand/Logo";
import { Notifications } from "./Notifications";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { buttonClass } from "@/components/ui/button";
import { useOps } from "@/features/ops/state/OpsProvider";
import { opsBase, pageHref } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Avatar, Modal } from "./ui";

const WELCOME_KEY = "antebic-ops-welcome-v1";

export function OpsShell({ children }: { children: React.ReactNode }) {
  const { t, locale, state, index, resetDemo } = useOps();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const base = opsBase(locale);

  useEffect(() => setOpen(false), [pathname]);

  // One-time notice that everything in the demo is fictitious.
  const [welcome, setWelcome] = useState(false);
  useEffect(() => {
    try {
      if (!window.localStorage.getItem(WELCOME_KEY)) setWelcome(true);
    } catch {}
  }, []);
  const closeWelcome = () => {
    try {
      window.localStorage.setItem(WELCOME_KEY, "1");
    } catch {}
    setWelcome(false);
  };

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
  const tabItems = [
    { href: base, label: t.nav.dashboard, icon: LayoutDashboard, exact: true, count: 0 },
    { href: `${base}/invoices`, label: t.nav.invoices, icon: FileText, exact: false, count: 0 },
    { href: `${base}/incidents`, label: t.nav.incidents, icon: AlertTriangle, exact: false, count: openIncidents },
    { href: `${base}/follow-up`, label: t.nav.followUp, icon: CalendarClock, exact: false, count: overdueFollowUps },
  ];
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));
  const me = index.users.get(state.settings.preferences.currentUserId);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <Link href={base} aria-label={t.app.name} className="rounded-md">
          <AntebicLogo size="sm" product="Operations" />
        </Link>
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
                        active ? "bg-violet-600 text-white shadow-[0_8px_24px_-12px_rgba(121,91,255,0.9)]" : "text-slate-400 hover:bg-white/[0.04] hover:text-paper",
                      )}
                    >
                      <Icon className={cn("h-4 w-4", active ? "text-white" : "text-slate-500 group-hover:text-slate-300")} strokeWidth={1.8} />
                      <span className="flex-1">{item.label}</span>
                      {"count" in item && !!item.count && (
                        <span className={cn("min-w-5 rounded-full px-1.5 py-px text-center text-[11px] font-semibold tabular-nums", active ? "bg-night-950/40 text-white" : "bg-violet-600 text-white")}>{item.count}</span>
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
        <div className="sm:hidden"><LanguageSwitcher locale={locale} label={t.app.language} /></div>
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
          <AntebicSymbol className="h-7 w-7 lg:hidden" />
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
            <span className="hidden sm:block"><LanguageSwitcher locale={locale} label={t.app.language} /></span>
            <Notifications />
            {me && (
              <Link href={`${base}/settings#preferences`} title={t.app.profile} className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-1 hover:bg-white/[0.05] sm:pr-2.5">
                <Avatar name={me.name} className="h-8 w-8 text-[11px]" />
                <span className="hidden text-left leading-tight xl:block">
                  <span className="block text-[12.5px] font-medium text-paper">{me.name}</span>
                  <span className="block text-[11px] text-slate-500">{t.role[me.role]}</span>
                </span>
              </Link>
            )}
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
        <footer className="mx-auto max-w-[1400px] px-4 pb-24 text-[11.5px] text-slate-500 sm:px-6 lg:pb-8">{t.app.demoNotice}</footer>
      </div>

      {/* mobile tab bar */}
      <nav aria-label={t.app.name} className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-night-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <ul className="grid grid-cols-5">
          {tabItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={cn("relative flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium", active ? "text-violet-300" : "text-slate-400")}>
                  <span className="relative">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                    {!!item.count && <span className="absolute -right-2.5 -top-1.5 min-w-4 rounded-full bg-violet-600 px-1 text-center text-[9.5px] font-semibold leading-4 text-white">{item.count}</span>}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <button onClick={() => setOpen(true)} className="flex w-full flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium text-slate-400">
              <MoreHorizontal className="h-5 w-5" strokeWidth={1.8} />
              {t.app.more}
            </button>
          </li>
        </ul>
      </nav>

      <Modal
        open={welcome}
        onClose={closeWelcome}
        title={t.app.welcomeTitle}
        closeLabel={t.common.close}
        size="sm"
        footer={<button className={buttonClass({ variant: "primary" })} onClick={closeWelcome}>{t.app.welcomeAction}</button>}
      >
        <div className="flex gap-3">
          <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" strokeWidth={1.8} aria-hidden />
          <div>
            <p className="text-sm leading-relaxed text-slate-300">{t.app.welcomeText}</p>
            <ul className="mt-4 space-y-2.5">
              {t.app.welcomePoints.map((p) => (
                <li key={p} className="flex gap-2.5 text-sm text-slate-200">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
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
