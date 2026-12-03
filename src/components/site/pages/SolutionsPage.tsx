import { FolderCheck, ReceiptText, ScanSearch, CalendarClock, Workflow, Cog, Check, X, Building2 } from "lucide-react";
import { PageHero } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { CtaBand } from "../CtaBand";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";
import { cn } from "@/lib/cn";

const icons: Record<string, typeof Cog> = {
  documental: FolderCheck,
  facturacion: ReceiptText,
  incidencias: ScanSearch,
  seguimiento: CalendarClock,
  procesos: Workflow,
  automatizacion: Cog,
};

export function SolutionsPage({ locale, d }: { locale: Locale; d: SiteDictionary }) {
  const s = d.solutions;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.services.map((svc, i) => {
            const Icon = icons[svc.id] ?? Cog;
            const available = svc.status === "available";
            return (
              <Reveal as="article" key={svc.id} delay={(i % 3) * 70} className="surface group flex flex-col p-7 transition-colors hover:border-white/15">
                <div className="flex items-start justify-between gap-4">
                  <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl border", available ? "border-violet-500/30 bg-violet-500/10 text-violet-300" : "border-white/10 bg-white/[0.03] text-slate-400")}>
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] font-medium",
                      available ? "border-teal-500/30 bg-teal-500/10 text-teal-300" : "border-amber-400/30 bg-amber-400/10 text-amber-400",
                    )}
                  >
                    {available ? d.common.available : d.common.inDevelopment}
                  </span>
                </div>
                <h2 className="mt-7 text-xl font-semibold text-paper">{svc.title}</h2>
                <p className="mt-2.5 leading-relaxed text-slate-400">{svc.summary}</p>
                <div className="mt-auto pt-7">
                  <p className="eyebrow !text-slate-500">{s.includesLabel}</p>
                  <ul className="mt-3 space-y-2">
                    {svc.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" strokeWidth={2.2} />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-night-950/60 py-20 sm:py-24">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal className="surface p-8 sm:p-10">
            <Building2 className="h-6 w-6 text-teal-400" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-bold text-paper">{s.audience.title}</h2>
            <p className="mt-3 text-slate-400">{s.audience.text}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.audience.items.map((a) => (
                <li key={a} className="rounded-lg border border-white/[0.07] bg-night-900 px-4 py-3 text-sm text-slate-200">{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="surface p-8 sm:p-10" delay={100}>
            <X className="h-6 w-6 text-rose-400" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-bold text-paper">{s.scope.title}</h2>
            <p className="mt-3 text-slate-400">{s.scope.text}</p>
            <ul className="mt-6 space-y-2.5">
              {s.scope.items.map((a) => (
                <li key={a} className="flex items-center gap-3 text-slate-300">
                  <span className="h-px w-4 bg-rose-400/60" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="pt-24 sm:pt-32">
        <CtaBand
          title={d.home.cta.title}
          text={d.home.cta.text}
          primary={{ label: d.home.cta.primary, href: pageHref(locale, "contact") }}
          secondary={{ label: d.nav.howItWorks, href: pageHref(locale, "howItWorks") }}
        />
      </div>
    </>
  );
}
