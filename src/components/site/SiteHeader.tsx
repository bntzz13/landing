"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AntebicLogo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LanguageMenu } from "./LanguageMenu";
import { buttonClass } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { opsBase, pageHref, type SitePage } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";
import { cn } from "@/lib/cn";

const navPages: SitePage[] = ["home", "solutions", "howItWorks", "pilot", "demo", "contact"];

export function SiteHeader({ locale, nav, common }: { locale: Locale; nav: SiteDictionary["nav"]; common: SiteDictionary["common"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (page: SitePage) => pathname === pageHref(locale, page);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-b border-white/[0.07] bg-night-900/85 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Link href={pageHref(locale, "home")} aria-label="ANTEBIC" className="rounded-md">
          <AntebicLogo showDescriptor />
        </Link>

        <nav aria-label={locale === "en" ? "Main" : "Principal"} className="hidden items-center gap-1 xl:flex">
          {navPages.map((p) => (
            <Link
              key={p}
              href={pageHref(locale, p)}
              aria-current={isActive(p) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap rounded-md px-3 py-2 text-[14px] transition-colors",
                isActive(p) ? "text-paper" : "text-slate-300 hover:text-paper",
              )}
            >
              {nav[p as keyof typeof nav]}
              {isActive(p) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-violet-500" />}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageMenu locale={locale} label={common.language} />
          <Link href={pageHref(locale, "contact")} className={buttonClass({ size: "sm", className: "h-9 px-4" })}>
            {nav.cta}
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-paper xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? common.close : common.menu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="animate-fade h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/[0.07] bg-night-900 xl:hidden">
          <nav aria-label={locale === "en" ? "Main" : "Principal"} className="container-site flex flex-col py-6">
            {navPages.map((p) => (
              <Link
                key={p}
                href={pageHref(locale, p)}
                aria-current={isActive(p) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-xl font-semibold",
                  isActive(p) ? "text-paper" : "text-slate-300",
                )}
              >
                {nav[p as keyof typeof nav]}
                {isActive(p) && <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <Link href={pageHref(locale, "contact")} className={buttonClass({ size: "lg" })}>
                {nav.cta}
              </Link>
              <Link href={opsBase(locale)} className={buttonClass({ variant: "secondary", size: "lg" })}>
                {nav.openDemo} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <span className="text-sm text-slate-400">{common.language}</span>
              <LanguageSwitcher locale={locale} label={common.language} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
