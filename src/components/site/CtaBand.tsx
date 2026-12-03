import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AntebicSymbol } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/button";
import { Reveal } from "./Reveal";

export function CtaBand({ title, text, primary, secondary }: { title: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-night-850 px-6 py-14 sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-violet-500/25 blur-[100px]" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-teal-500/15 blur-[100px]" aria-hidden />
          <AntebicSymbol className="pointer-events-none absolute -right-10 bottom-[-30%] hidden h-[420px] w-[420px] opacity-[0.08] md:block" />
          <div className="relative max-w-2xl">
            <h2 className="text-balance text-3xl font-bold leading-tight text-paper sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={primary.href} className={buttonClass({ size: "lg" })}>
                {primary.label} <ArrowRight className="h-4 w-4" />
              </Link>
              {secondary && (
                <Link href={secondary.href} className={buttonClass({ variant: "secondary", size: "lg" })}>
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
