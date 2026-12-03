import { UserCheck, ClipboardCheck } from "lucide-react";
import { PageHero } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { CtaBand } from "../CtaBand";
import { StepCards } from "../StepCards";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";

export function HowItWorksPage({ locale, d }: { locale: Locale; d: SiteDictionary }) {
  const h = d.howItWorks;
  return (
    <>
      <PageHero eyebrow={h.eyebrow} title={h.title} intro={h.intro}>
        <div className="mt-12">
          <StepCards steps={h.steps} anchorPrefix={h.anchorPrefix} />
        </div>
      </PageHero>
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <ol className="relative">
            <div className="absolute bottom-6 left-[23px] top-6 w-px bg-gradient-to-b from-violet-500/70 via-white/10 to-teal-500/70 md:left-1/2" aria-hidden />
            {h.steps.map((s, i) => (
              <Reveal as="li" id={`${h.anchorPrefix}${i + 1}`} key={s.title} className="relative grid scroll-mt-28 gap-6 pb-14 last:pb-0 md:grid-cols-2 md:gap-16">
                <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-night-900 font-display text-base font-bold text-paper md:left-1/2 md:-translate-x-1/2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={`pl-20 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16"}`}>
                  <p className="eyebrow">{h.doLabel}</p>
                  <h2 className="mt-3 text-2xl font-bold text-paper">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate-400">{s.text}</p>
                </div>
                <div className={`pl-20 md:pl-0 ${i % 2 === 0 ? "md:pl-16" : "md:order-1 md:pr-16 md:text-right"}`}>
                  <div className={`inline-flex flex-col rounded-xl border border-white/[0.08] bg-night-850 px-5 py-4 md:mt-7 ${i % 2 === 0 ? "" : "md:items-end"}`}>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-slate-500">{h.outputLabel}</span>
                    <span className="mt-1 font-medium text-teal-300">{s.output}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-night-950/60 py-20 sm:py-24">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal className="surface p-8 sm:p-10">
            <UserCheck className="h-6 w-6 text-violet-300" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-bold text-paper">{h.human.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-400">{h.human.text}</p>
          </Reveal>
          <Reveal className="surface p-8 sm:p-10" delay={100}>
            <ClipboardCheck className="h-6 w-6 text-teal-400" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-bold text-paper">{h.needs.title}</h2>
            <ul className="mt-5 space-y-3">
              {h.needs.items.map((n) => (
                <li key={n} className="flex gap-3 text-slate-300">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-teal-400" aria-hidden />
                  {n}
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
          secondary={{ label: d.home.cta.secondary, href: pageHref(locale, "demo") }}
        />
      </div>
    </>
  );
}
