import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("pill-eyebrow", align === "center" && "mx-auto")}>
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden />
          {eyebrow}
        </p>
      )}
      <H
        className={cn(
          "mt-5 text-balance font-bold text-paper",
          H === "h1" ? "text-4xl leading-[1.08] sm:text-5xl lg:text-[3.1rem]" : "text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
        )}
      >
        {title}
      </H>
      {intro && <p className="mt-5 text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">{intro}</p>}
    </div>
  );
}

/** Inner-page hero used by Solutions / How it works / Demo / Contact. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] pt-[72px]">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[620px] rounded-full bg-violet-500/15 blur-[120px]" aria-hidden />
      <div className="container-site relative py-20 sm:py-24">
        <div className="animate-rise grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} className="lg:col-span-7" />
          {intro && <p className="text-pretty text-base leading-relaxed text-slate-300 sm:text-lg lg:col-span-5 lg:pb-2">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
