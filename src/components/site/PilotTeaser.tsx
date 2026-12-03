import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";
import { Reveal } from "./Reveal";

/** Compact pilot call-to-action block (Home, Solutions). */
export function PilotTeaser({ locale, t }: { locale: Locale; t: SiteDictionary["pilot"]["teaser"] }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/[0.16] via-night-850 to-night-850 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-[90px]" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="pill-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden />{t.eyebrow}</p>
              <h2 className="mt-5 text-balance text-3xl font-bold leading-tight text-paper sm:text-4xl">{t.title}</h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-slate-300 sm:text-lg">{t.text}</p>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-3">
                {t.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-slate-200"><Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" strokeWidth={2.2} />{b}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href={`${pageHref(locale, "contact")}?interes=piloto`} className={buttonClass({ variant: "white", size: "lg", className: "px-6" })}>
                  {t.primary} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={pageHref(locale, "pilot")} className={buttonClass({ variant: "violetOutline", size: "lg", className: "px-6" })}>
                  {t.secondary}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
