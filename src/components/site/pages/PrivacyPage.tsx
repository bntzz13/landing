import { PageHero } from "../SectionHeading";
import type { SiteDictionary } from "@/i18n/site";

/** `formConnected`: contact delivery configured on the server (decided at build/render time). */
export function PrivacyPage({ d, formConnected }: { d: SiteDictionary; formConnected: boolean }) {
  const p = d.privacy;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.updated} />
      <section className="py-16 sm:py-24">
        <div className="container-site max-w-3xl space-y-10">
          {p.sections.map((s) => (
            <article key={s.title}>
              <h2 className="text-xl font-semibold text-paper">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">{formConnected && "textConnected" in s ? s.textConnected : s.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
