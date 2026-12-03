import type { Locale } from "@/i18n/config";
import type { LText } from "../domain/types";

const intl: Record<Locale, string> = { es: "es-ES", en: "en-GB" };
const DAY = 86_400_000;

/** Interpolates {placeholders}. */
export function fmt(template: string, vars: Record<string, string | number> = {}) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

/** Resolves bilingual seed text or returns user-entered text as-is. */
export function tx(value: LText | undefined, locale: Locale): string {
  if (!value) return "";
  return typeof value === "string" ? value : value[locale];
}

export function money(n: number, locale: Locale, compact = false) {
  return new Intl.NumberFormat(intl[locale], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: compact ? 0 : 2,
    minimumFractionDigits: compact ? 0 : 2,
    notation: compact && n >= 100_000 ? "compact" : "standard",
  }).format(n);
}

export function num(n: number, locale: Locale, digits = 0) {
  return new Intl.NumberFormat(intl[locale], { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
}

export function date(iso: string | undefined, locale: Locale, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric" }) {
  if (!iso) return "—";
  const d = iso.length === 10 ? new Date(`${iso}T12:00:00`) : new Date(iso);
  return new Intl.DateTimeFormat(intl[locale], opts).format(d);
}

export function dateTime(iso: string, locale: Locale) {
  return date(iso, locale, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function monthLabel(key: string, locale: Locale) {
  const [y, m] = key.split("-").map(Number);
  return new Intl.DateTimeFormat(intl[locale], { month: "short" }).format(new Date(y, m - 1, 15)).replace(".", "");
}

export function monthKey(iso: string) {
  return iso.slice(0, 7);
}

/** Last n month keys (YYYY-MM), oldest first. */
export function lastMonths(n: number, now = new Date()) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });
}

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Whole days from today to the given ISO date (negative = past). */
export function daysFromToday(isoDate: string) {
  const t = new Date(`${todayISO()}T00:00:00`).getTime();
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00`).getTime();
  return Math.round((d - t) / DAY);
}

export function daysBetween(a: string, b: string) {
  return (new Date(b).getTime() - new Date(a).getTime()) / DAY;
}

type RelDict = { today: string; yesterday: string; tomorrow: string; inDays: string; daysAgo: string; hoursAgo: string; minutesAgo: string; justNow: string };

/** Relative date for a calendar date (today / tomorrow / in N days / N days ago). */
export function relDay(isoDate: string, t: RelDict) {
  const n = daysFromToday(isoDate);
  if (n === 0) return t.today;
  if (n === 1) return t.tomorrow;
  if (n === -1) return t.yesterday;
  return n > 0 ? fmt(t.inDays, { n }) : fmt(t.daysAgo, { n: -n });
}

/** Relative time for a timestamp. */
export function relTime(iso: string, t: RelDict) {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 60_000) return t.justNow;
  if (diff < 3_600_000) return fmt(t.minutesAgo, { n: Math.floor(diff / 60_000) });
  if (diff < DAY) return fmt(t.hoursAgo, { n: Math.floor(diff / 3_600_000) });
  return relDay(iso.slice(0, 10), t);
}
