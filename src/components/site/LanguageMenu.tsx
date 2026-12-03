"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routes";
import { cn } from "@/lib/cn";

/** Compact "ES ▾" language menu (desktop header). */
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${localeNames[locale]}`}
        className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 font-display text-[12px] font-bold uppercase tracking-wider text-paper transition-colors hover:border-white/20"
      >
        {locale}
        <ChevronDown className={cn("h-3.5 w-3.5 text-slate-400 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div role="menu" className="animate-pop absolute right-0 top-11 z-50 w-40 overflow-hidden rounded-xl border border-white/10 bg-night-800 p-1 shadow-2xl">
          {locales.map((l) => (
            <Link
              key={l}
              role="menuitem"
              href={switchLocalePath(pathname, l)}
              hrefLang={l}
              lang={l}
              className={cn("flex items-center justify-between rounded-lg px-3 py-2 text-[13px]", l === locale ? "bg-white/[0.06] text-paper" : "text-slate-300 hover:bg-white/[0.04] hover:text-paper")}
            >
              <span><span className="mr-2 font-display text-[11px] font-bold uppercase text-slate-500">{l}</span>{localeNames[l]}</span>
              {l === locale && <Check className="h-3.5 w-3.5 text-teal-400" />}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
