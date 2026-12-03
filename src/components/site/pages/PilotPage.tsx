import Link from "next/link";
import { ArrowRight, Check, X, Target, ClipboardCheck } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";
import { PageHero } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { CtaBand } from "../CtaBand";

export function PilotPage({ locale, d }: { locale: Locale; d: SiteDictionary }) {
  const p = d.pilot;
  const contactHref = `${pageHref(locale, "contact")}?interes=piloto`;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={contactHref} className={buttonClass({ variant: "white", size: "lg", className: "px-7" })}>
            {p.cta} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={pageHref(locale, "demo")} className={buttonClass({ variant: "violetOutline", size: "lg", className: "px-7" })}>
            {p.ctaSecondary}
          </Link>
        </div>
      </PageHero>

      {/* For whom + phases */}
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-2xl font-bold text-paper">{p.forWhoTitle}</h2>
            <ul className="mt-6 space-y-4">
              {p.forWho.map((x) => (
                <li key={x} className="flex gap-3 text-slate-300"><Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" strokeWidth={2.2} />{x}</li>
              ))}
            </ul>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal><h2 className="text-2xl font-bold text-paper">{p.phasesTitle}</h2></Reveal>
            <ol className="mt-6 space-y-3">
              {p.phases.map((ph, i) => (
                <Reveal as="li" key={ph.title} delay={i * 50} className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-white/[0.09] bg-night-850/80 p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-500/40 bg-violet-500/10 font-display text-sm font-bold text-violet-200">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-paper">{ph.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-400">{ph.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <p className="mt-4 text-sm text-slate-400">{p.phasesNote}</p>
          </div>
        </div>
      </section>

      {/* Includes / excludes */}
      <section id="alcance" className="scroll-mt-24 border-y border-white/[0.06] bg-night-950/60 py-20 sm:py-24">
        <div className="container-site grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-teal-500/25 bg-teal-500/[0.05] p-7 sm:p-8">
            <h2 className="text-xl font-bold text-paper">{p.includesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {p.includes.map((x) => (
                <li key={x} className="flex gap-3 text-slate-200"><Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" strokeWidth={2.2} />{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="rounded-2xl border border-white/[0.09] bg-night-850/80 p-7 sm:p-8">
            <h2 className="text-xl font-bold text-paper">{p.excludesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {p.excludes.map((x) => (
                <li key={x} className="flex gap-3 text-slate-300"><X className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" strokeWidth={2.2} />{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Measure + needs */}
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-white/[0.09] bg-night-850/80 p-7 sm:p-8">
            <Target className="h-6 w-6 text-violet-300" strokeWidth={1.6} />
            <h2 className="mt-4 text-xl font-bold text-paper">{p.measureTitle}</h2>
            <p className="mt-2 text-slate-400">{p.measureText}</p>
            <ul className="mt-4 space-y-2.5">
              {p.measure.map((x) => (
                <li key={x} className="flex gap-3 text-slate-200"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />{x}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-slate-400">{p.measureNote}</p>
          </Reveal>
          <Reveal delay={80} className="rounded-2xl border border-white/[0.09] bg-night-850/80 p-7 sm:p-8">
            <ClipboardCheck className="h-6 w-6 text-teal-400" strokeWidth={1.6} />
            <h2 className="mt-4 text-xl font-bold text-paper">{d.howItWorks.needs.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {d.howItWorks.needs.items.map((x) => (
                <li key={x} className="flex gap-3 text-slate-200"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-teal-400" aria-hidden />{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="container-site max-w-3xl">
          <Reveal><h2 className="text-2xl font-bold text-paper">{p.faqTitle}</h2></Reveal>
          <div className="mt-6 divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-night-850/80">
            {p.faq.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl leading-none text-violet-300 transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-4">
        <CtaBand
          title={p.teaser.title}
          text={p.phasesNote}
          primary={{ label: p.cta, href: contactHref }}
          secondary={{ label: p.ctaSecondary, href: pageHref(locale, "demo") }}
        />
      </div>
    </>
  );
}
