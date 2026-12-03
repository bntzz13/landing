import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, FileWarning, Hash, ClipboardList, FileX, AlertCircle, Clock, Network,
  Eye, Repeat, Crosshair, UserCheck, CalendarCheck, TrendingUp, Check,
} from "lucide-react";
import { HeroVisual, HeroWaves } from "@/components/site/HeroVisual";
import { serviceIcons } from "@/components/site/serviceIcons";
import { PanelPreview } from "@/components/site/PanelPreview";
import { LaptopFrame } from "@/components/site/LaptopFrame";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { Supervision } from "@/components/site/Supervision";
import { PilotTeaser } from "@/components/site/PilotTeaser";
import { buttonClass } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { opsBase, pageHref } from "@/i18n/routes";
import { getSiteDictionary } from "@/i18n/site";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return buildMetadata(locale, "home");
}

const problemIcons = [FileWarning, Hash, ClipboardList, FileX, AlertCircle, Clock, Network];
const benefitIcons = [Eye, Repeat, Crosshair, UserCheck, CalendarCheck, TrendingUp];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const d = getSiteDictionary(locale);
  const h = d.home;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: "Your business. Better connected.",
    description: d.meta.home.description,
    url: `${siteConfig.url}/${locale}`,
    logo: `${siteConfig.url}/antebic-symbol.svg`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative overflow-hidden pt-[72px]">
        <HeroWaves />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-night-900" aria-hidden />
        <div className="container-site relative grid items-center gap-6 pb-10 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-6 lg:pb-14 lg:pt-24">
          <div className="lg:col-span-7">
            <h1 className="animate-rise font-display text-[2.9rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper sm:text-6xl lg:text-[4.4rem] lg:[&>span]:whitespace-nowrap xl:text-[4.75rem]" style={{ animationDelay: "80ms" }}>
              {h.hero.title.split(". ").map((part, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? "block text-violet-400" : "block"}>
                  {i === arr.length - 1 ? part : `${part}.`}
                </span>
              ))}
            </h1>
            <p className="animate-rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl" style={{ animationDelay: "160ms" }}>
              {h.hero.subtitle}
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <Link href="#descubrir" className={buttonClass({ variant: "white", size: "lg", className: "px-7" })}>
                {h.hero.primary} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={pageHref(locale, "contact")} className={buttonClass({ variant: "violetOutline", size: "lg", className: "px-7" })}>
                {h.hero.secondary}
              </Link>
            </div>
          </div>
          <div className="relative hidden sm:block lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
        <nav aria-label={h.hero.stripLabel} className="relative">
          <ul className="container-site grid grid-cols-2 gap-x-4 gap-y-5 pb-12 pt-4 sm:grid-cols-3 lg:grid-cols-5 lg:pb-16">
            {d.solutions.services.slice(0, 5).map((svc, i) => {
              const Icon = serviceIcons[svc.id];
              const [first, rest] = h.hero.strip[i].split("|");
              return (
                <li key={svc.id}>
                  <Link href={`${pageHref(locale, "solutions")}#${svc.id}`} className="group flex items-center gap-3.5 rounded-xl py-1 text-[13.5px] leading-snug text-slate-300 transition-colors hover:text-paper">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/[0.08] text-violet-300 transition-colors group-hover:border-violet-400/50">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span>{first}<br />{rest}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>

      {/* 1. PROBLEMS */}
      <section id="descubrir" className="scroll-mt-20 py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading eyebrow={h.problems.eyebrow} title={h.problems.title} intro={h.problems.intro} />
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:pl-10">
            {h.problems.items.map((item, i) => {
              const Icon = problemIcons[i];
              return (
                <Reveal as="li" key={item.title} delay={i * 40} className="group grid grid-cols-[auto_1fr] gap-5 border-t border-white/[0.07] py-7 last:border-b">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-night-850 text-slate-300 transition-colors group-hover:border-violet-500/40 group-hover:text-violet-300">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="flex items-baseline gap-3 text-lg font-semibold text-paper">
                      <span className="font-display text-xs tabular-nums text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-slate-400">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="relative border-y border-white/[0.06] bg-night-950/60 py-24 sm:py-32">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading eyebrow={h.how.eyebrow} title={h.how.title} intro={h.how.intro} />
            </Reveal>
            <Link href={pageHref(locale, "howItWorks")} className={buttonClass({ variant: "outline", className: "self-start lg:self-auto" })}>
              {h.how.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-violet-500/60 via-white/10 to-teal-500/60 lg:block" aria-hidden />
            {h.how.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="relative lg:pr-8">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-night-900 font-display text-sm font-bold text-paper">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-paper">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* HUMAN OVERSIGHT */}
      <Supervision t={d.supervision} />

      {/* 3. BENEFITS */}
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={h.benefits.eyebrow} title={h.benefits.title} />
          </Reveal>
          <div className="mt-14 grid overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {h.benefits.items.map((b, i) => {
              const Icon = benefitIcons[i];
              return (
                <Reveal key={b.title} delay={(i % 3) * 70} className="group relative border-white/[0.07] p-8 transition-colors hover:bg-white/[0.02] max-sm:border-b sm:max-lg:[&:nth-child(odd)]:border-r sm:max-lg:[&:nth-child(-n+4)]:border-b lg:[&:nth-child(-n+3)]:border-b lg:[&:not(:nth-child(3n))]:border-r">
                  <Icon className="h-6 w-6 text-teal-400" strokeWidth={1.6} />
                  <h3 className="mt-6 text-lg font-semibold text-paper">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{b.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PANEL */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-night-950/60 py-24 sm:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={h.panel.eyebrow} title={h.panel.title} intro={h.panel.text} />
            <ul className="mt-8 space-y-3">
              {h.panel.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500/15 text-teal-400">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={opsBase(locale)} className={buttonClass({ size: "lg" })}>
                {h.panel.cta} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">{h.panel.note}</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <LaptopFrame>
              <PanelPreview t={d.preview} demoLabel={d.common.demoData} />
            </LaptopFrame>
          </Reveal>
        </div>
      </section>

      {/* PILOT */}
      <PilotTeaser locale={locale} t={d.pilot.teaser} />

      {/* 5. METHOD */}
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={h.method.eyebrow} title={h.method.title} />
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-5">
            {h.method.items.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 60} className="bg-night-900 p-7">
                <span className="font-display text-3xl font-extrabold text-transparent [-webkit-text-stroke:1px_rgb(154_130_255/0.7)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-semibold text-paper">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. CTA */}
      <CtaBand
        title={h.cta.title}
        text={h.cta.text}
        primary={{ label: h.cta.primary, href: pageHref(locale, "contact") }}
        secondary={{ label: h.cta.secondary, href: pageHref(locale, "demo") }}
      />
    </>
  );
}
