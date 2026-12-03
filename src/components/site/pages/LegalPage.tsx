import Link from "next/link";
import { PageHero } from "../SectionHeading";
import type { LegalOwner } from "@/config/legal";
import type { SiteDictionary } from "@/i18n/site";

/** Legal notice (LSSI-CE art. 10). Only rendered when real owner data is configured. */
export function LegalPage({ d, owner, privacyHref }: { d: SiteDictionary; owner: LegalOwner; privacyHref: string }) {
  const l = d.legal;
  const company = owner.kind === "company";
  const rows: [string, React.ReactNode][] = [
    [company ? l.fields.nameCompany : l.fields.name, owner.name],
    [company ? l.fields.taxIdCompany : l.fields.taxId, owner.taxId],
    [l.fields.address, owner.address],
    [l.fields.email, <a key="e" href={`mailto:${owner.email}`} className="text-violet-300 hover:text-violet-200">{owner.email}</a>],
    ...(owner.phone ? [[l.fields.phone, owner.phone] as [string, React.ReactNode]] : []),
    ...(company && owner.registry ? [[l.fields.registry, owner.registry] as [string, React.ReactNode]] : []),
  ];
  return (
    <>
      <PageHero eyebrow={l.eyebrow} title={l.title} />
      <section className="py-16 sm:py-24">
        <div className="container-site max-w-3xl space-y-10">
          <article>
            <h2 className="text-xl font-semibold text-paper">{l.ownerTitle}</h2>
            <p className="mt-3 leading-relaxed text-slate-300">{l.ownerIntro}</p>
            <dl className="mt-5 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-night-850/70">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
                  <dt className="text-sm text-slate-400">{k}</dt>
                  <dd className="text-[15px] text-paper [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
          {l.sections.map((s, i) => (
            <article key={s.title}>
              <h2 className="text-xl font-semibold text-paper">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                {s.text}
                {i === l.sections.length - 2 && (
                  <> <Link href={privacyHref} className="text-violet-300 hover:text-violet-200">→</Link></>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
