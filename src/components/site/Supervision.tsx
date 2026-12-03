import { Cpu, UserCheck, ShieldCheck } from "lucide-react";
import type { SiteDictionary } from "@/i18n/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** "What the system does / what a person does" + non-negotiable rules. Used on Home and How it works. */
export function Supervision({ t, className = "" }: { t: SiteDictionary["supervision"]; className?: string }) {
  return (
    <section id="supervision" className={`scroll-mt-24 py-24 sm:py-28 ${className}`}>
      <div className="container-site">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-white/[0.09] bg-night-850/80 p-7">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-paper">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300"><Cpu className="h-5 w-5" strokeWidth={1.7} /></span>
              {t.systemTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.system.map((x) => (
                <li key={x} className="flex gap-3 text-slate-300"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden />{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="rounded-2xl border border-violet-500/30 bg-gradient-to-b from-violet-500/[0.10] to-night-850/80 p-7">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-paper">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300"><UserCheck className="h-5 w-5" strokeWidth={1.7} /></span>
              {t.personTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.person.map((x) => (
                <li key={x} className="flex gap-3 text-slate-200"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-5 rounded-2xl border border-teal-500/25 bg-teal-500/[0.05] p-7">
          <h3 className="flex items-center gap-2.5 text-base font-semibold text-paper">
            <ShieldCheck className="h-5 w-5 text-teal-400" strokeWidth={1.8} /> {t.rulesTitle}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.rules.map((r) => (
              <li key={r} className="flex gap-3 text-[15px] text-slate-200"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden />{r}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
