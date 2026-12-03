"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routes";
import { cn } from "@/lib/cn";

/** Visible ES / EN switcher that keeps the user on the equivalent page. */
export function LanguageSwitcher({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <nav aria-label={label} className={cn("flex items-center rounded-lg border border-white/10 p-0.5", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          title={localeNames[l]}
          className={cn(
            "rounded-md px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider transition-colors",
            l === locale ? "bg-white/10 text-paper" : "text-slate-400 hover:text-paper",
          )}
        >
          {l}
          <span className="sr-only"> — {localeNames[l]}</span>
        </Link>
      ))}
    </nav>
  );
}
