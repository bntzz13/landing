import { Search, Crosshair, FolderOpen, AlertTriangle, CalendarDays, BarChart3, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const icons = [Search, Crosshair, FolderOpen, AlertTriangle, CalendarDays, BarChart3];

/** Six process steps as connected cards. Each card links to its detailed step (#paso-n). */
export function StepCards({ steps, anchorPrefix }: { steps: { title: string }[]; anchorPrefix?: string }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
      {steps.map((s, i) => {
        const Icon = icons[i % icons.length];
        const body = (
          <>
            <Icon className="h-6 w-6 text-violet-400" strokeWidth={1.7} />
            <p className="mt-6 text-[14.5px] font-semibold leading-snug text-paper">
              <span className="tabular-nums">{i + 1}.</span> {s.title}
            </p>
          </>
        );
        const card = "flex h-full min-h-[150px] flex-col rounded-2xl border border-white/[0.09] bg-gradient-to-b from-night-800/90 to-night-850/90 p-5 transition-colors";
        return (
          <Reveal as="li" key={s.title} delay={i * 60} className="relative flex items-stretch lg:pr-6 lg:last:pr-0">
            {anchorPrefix ? (
              <a href={`#${anchorPrefix}${i + 1}`} className={`${card} w-full hover:border-violet-500/40`}>{body}</a>
            ) : (
              <div className={`${card} w-full`}>{body}</div>
            )}
            {i < steps.length - 1 && (
              <span className="absolute right-0 top-1/2 hidden w-6 -translate-y-1/2 justify-center text-slate-500 lg:flex" aria-hidden>
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Reveal>
        );
      })}
    </ol>
  );
}
