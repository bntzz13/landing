import Link from "next/link";
import { ArrowUpRight, ShieldAlert, LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3 } from "lucide-react";
import { PageHero } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { PanelPreview } from "../PanelPreview";
import { buttonClass } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { opsBase } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";

const icons = [LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3];

export function DemoPage({ locale, d }: { locale: Locale; d: SiteDictionary }) {
  const m = d.demo;
  return (
    <>
      <PageHero eyebrow={m.eyebrow} title={m.title} intro={m.intro}>
        <div className="animate-rise mt-10" style={{ animationDelay: "200ms" }}>
          <Link href={opsBase(locale)} className={buttonClass({ size: "lg" })}>
            {m.cta} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>
      <section className="py-20 sm:py-28">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <PanelPreview t={d.preview} demoLabel={d.common.demoData} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={100}>
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-7">
              <p className="flex items-center gap-2.5 font-display font-semibold text-amber-400">
                <ShieldAlert className="h-5 w-5" strokeWidth={1.8} /> {m.disclaimerTitle}
              </p>
              <ul className="mt-4 space-y-2.5">
                {m.disclaimer.map((x) => (
                  <li key={x} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="container-site mt-20">
          <h2 className="text-2xl font-bold text-paper sm:text-3xl">{m.modulesTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {m.modules.map((mod, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={mod.title} delay={(i % 3) * 60} className="surface p-6">
                  <Icon className="h-5 w-5 text-teal-400" strokeWidth={1.7} />
                  <h3 className="mt-4 font-semibold text-paper">{mod.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{mod.text}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href={opsBase(locale)} className={buttonClass({ size: "lg" })}>
              {m.cta} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
