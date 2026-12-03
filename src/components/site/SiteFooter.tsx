import { legalOwner } from "@/config/legal";
import Link from "next/link";
import { AntebicLogo } from "@/components/brand/Logo";
import type { Locale } from "@/i18n/config";
import { opsBase, pageHref } from "@/i18n/routes";
import type { SiteDictionary } from "@/i18n/site";
import { siteConfig } from "@/config/site";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: SiteDictionary }) {
  const { footer, nav } = dict;
  const year = new Date().getFullYear();
  const col = "flex flex-col gap-3 text-sm";
  const link = "text-slate-400 transition-colors hover:text-paper";
  return (
    <footer className="relative border-t border-white/[0.07] bg-night-950">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <AntebicLogo showDescriptor size="md" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">{footer.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div className={col}>
            <p className="eyebrow !text-slate-500">{footer.company}</p>
            <Link className={link} href={pageHref(locale, "home")}>{nav.home}</Link>
            <Link className={link} href={pageHref(locale, "howItWorks")}>{nav.howItWorks}</Link>
            <Link className={link} href={pageHref(locale, "contact")}>{nav.contact}</Link>
          </div>
          <div className={col}>
            <p className="eyebrow !text-slate-500">{footer.product}</p>
            <Link className={link} href={pageHref(locale, "solutions")}>{nav.solutions}</Link>
            <Link className={link} href={pageHref(locale, "pilot")}>{nav.pilot}</Link>
            <Link className={link} href={pageHref(locale, "demo")}>{nav.demo}</Link>
            <Link className={link} href={opsBase(locale)}>ANTEBIC Operations</Link>
          </div>
          <div className={col}>
            <p className="eyebrow !text-slate-500">{footer.legal}</p>
            <Link className={link} href={pageHref(locale, "privacy")}>{footer.privacy}</Link>
            <Link className={link} href={pageHref(locale, "cookies")}>{footer.cookies}</Link>
            {legalOwner && <Link className={link} href={pageHref(locale, "legal")}>{footer.legalNotice}</Link>}
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ANTEBIC. {footer.rights}</p>
          {siteConfig.prototype && <p>{footer.prototype}</p>}
        </div>
      </div>
    </footer>
  );
}
