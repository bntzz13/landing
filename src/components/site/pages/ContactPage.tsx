import { PageHero } from "../SectionHeading";
import { ContactForm } from "./ContactForm";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";

export function ContactPage({ locale, d }: { locale: Locale; d: SiteDictionary }) {
  const c = d.contact;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm t={c} locale={locale} privacyHref={pageHref(locale, "privacy")} />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="font-display text-lg font-semibold text-paper">{c.nextTitle}</h2>
            <ol className="mt-6 space-y-6">
              {c.next.map((n, i) => (
                <li key={n} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-display text-sm font-bold text-paper">{i + 1}</span>
                  <p className="pt-1 leading-relaxed text-slate-300">{n}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
