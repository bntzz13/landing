import { PageHero } from "../SectionHeading";
import type { SiteDictionary } from "@/i18n/site";

export function CookiesPage({ d }: { d: SiteDictionary }) {
  const c = d.cookies;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.updated} />
      <section className="py-16 sm:py-24">
        <div className="container-site max-w-3xl space-y-10">
          {c.sections.map((s) => (
            <article key={s.title}>
              <h2 className="text-xl font-semibold text-paper">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">{s.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
