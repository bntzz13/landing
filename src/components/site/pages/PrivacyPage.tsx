import Link from "next/link";
import { PageHero } from "../SectionHeading";
import type { SiteDictionary } from "@/i18n/site";

/** `formConnected`: contact delivery configured on the server (decided at build/render time). */
export function PrivacyPage({ d, formConnected, cookiesHref }: { d: SiteDictionary; formConnected: boolean; cookiesHref: string }) {
  const p = d.privacy;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.updated} />
      <section className="py-16 sm:py-24">
        <div className="container-site max-w-3xl space-y-10">
          {p.sections.map((s, i) => (
            <article key={s.title}>
              <h2 className="text-xl font-semibold text-paper">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                {formConnected && "textConnected" in s ? s.textConnected : s.text}
                {i === p.sections.length - 1 && (
                  <> <Link href={cookiesHref} className="text-violet-300 underline underline-offset-2 hover:text-violet-200">{d.footer.cookies}</Link></>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
