"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { validateContact, volumeOptions, interestOptions, type ContactErrors, type ContactInput } from "@/lib/contact";
import { buttonClass } from "@/components/ui/button";
import type { SiteDictionary } from "@/i18n/site";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

const empty: ContactInput = { name: "", company: "", email: "", phone: "", volume: "", interest: "consulta", problem: "", consent: false, website: "" };

export function ContactForm({ t, locale, privacyHref }: { t: SiteDictionary["contact"]; locale: Locale; privacyHref: string }) {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorKind, setErrorKind] = useState<"generic" | "rateLimited" | "delivery">("generic");
  // Whether the server actually forwarded the request (Resend configured).
  const [delivered, setDelivered] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect the interest from links such as /contacto?interes=piloto.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("interes");
    if (q && (interestOptions as readonly string[]).includes(q)) setValues((v) => ({ ...v, interest: q }));
  }, []);

  const set = <K extends keyof ContactInput>(k: K, v: ContactInput[K]) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactInput) => {
    setTouched((p) => ({ ...p, [k]: true }));
    setErrors(validateContact(values));
  };
  const err = (k: keyof ContactInput) => (touched[k] && errors[k] ? t.errors[errors[k]!] : undefined);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, company: true, email: true, phone: true, volume: true, problem: true, consent: true });
    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...values, locale }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.errors) setErrors(data.errors);
        setErrorKind(res.status === 429 ? "rateLimited" : res.status === 502 ? "delivery" : "generic");
        setState("error");
        return;
      }
      setDelivered(data?.delivered === true);
      setState("done");
    } catch {
      setErrorKind("delivery");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="animate-pop surface p-8 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/15 text-teal-400">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-6 text-2xl font-bold text-paper">{t.success.title}</h2>
        <p className="mt-2 text-slate-300">{t.success.text}</p>
        {!delivered && <p className="mt-5 rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-4 text-sm leading-relaxed text-amber-200/90">{t.success.prototype}</p>}
        <button
          type="button"
          className={buttonClass({ variant: "secondary", className: "mt-8" })}
          onClick={() => {
            setValues(empty);
            setTouched({});
            setErrors({});
            setState("idle");
          }}
        >
          {t.success.again}
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0 && Object.keys(touched).length > 5;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="surface space-y-5 p-6 sm:p-9">
      {(state === "error" || hasErrors) && (
        <p role="alert" className="flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0" /> {state === "error" ? t.errors[errorKind] : t.errors.summary}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={t.form.name} error={err("name")}>
          <input id="name" name="name" autoComplete="name" className="field" value={values.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} aria-invalid={!!err("name")} aria-describedby={err("name") ? "name-error" : undefined} maxLength={120} required />
        </Field>
        <Field id="company" label={t.form.company} error={err("company")}>
          <input id="company" name="company" autoComplete="organization" className="field" value={values.company} onChange={(e) => set("company", e.target.value)} onBlur={() => blur("company")} aria-invalid={!!err("company")} aria-describedby={err("company") ? "company-error" : undefined} maxLength={160} required />
        </Field>
        <Field id="email" label={t.form.email} error={err("email")}>
          <input id="email" name="email" type="email" autoComplete="email" className="field" value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} aria-invalid={!!err("email")} aria-describedby={err("email") ? "email-error" : undefined} maxLength={200} required />
        </Field>
        <Field id="phone" label={<>{t.form.phone} <span className="font-normal text-slate-500">({t.form.optional})</span></>} error={err("phone")}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" value={values.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} aria-invalid={!!err("phone")} aria-describedby={err("phone") ? "phone-error" : undefined} maxLength={20} />
        </Field>
      </div>
      <Field id="interest" label={t.form.interest}>
        <select id="interest" name="interest" className="field appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238e97b5' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} value={values.interest} onChange={(e) => set("interest", e.target.value)}>
          {interestOptions.map((v) => (
            <option key={v} value={v} className="text-paper">{t.form.interests[v]}</option>
          ))}
        </select>
      </Field>
      <Field id="volume" label={t.form.volume} error={err("volume")}>
        <select id="volume" name="volume" className={cn("field appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10", !values.volume && "text-slate-500")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238e97b5' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} value={values.volume} onChange={(e) => set("volume", e.target.value)} onBlur={() => blur("volume")} aria-invalid={!!err("volume")} aria-describedby={err("volume") ? "volume-error" : undefined} required>
          <option value="" disabled>{t.form.volumePlaceholder}</option>
          {volumeOptions.map((v) => (
            <option key={v} value={v} className="text-paper">{t.form.volumes[v]}</option>
          ))}
        </select>
      </Field>
      <Field id="problem" label={t.form.problem} error={err("problem")} hint={`${values.problem.trim().length} / 3000`}>
        <textarea id="problem" name="problem" rows={5} className="field resize-y" placeholder={t.form.problemPlaceholder} value={values.problem} onChange={(e) => set("problem", e.target.value)} onBlur={() => blur("problem")} aria-invalid={!!err("problem")} aria-describedby={err("problem") ? "problem-error" : undefined} maxLength={3000} required />
      </Field>
      <p className="text-xs text-slate-500">{t.form.noRealDocs}</p>
      {/* honeypot */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
          <input type="checkbox" name="consent" checked={values.consent} onChange={(e) => { set("consent", e.target.checked); setTouched((p) => ({ ...p, consent: true })); setErrors(validateContact({ ...values, consent: e.target.checked })); }} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-violet-500" aria-invalid={!!err("consent")} aria-describedby={err("consent") ? "consent-error" : undefined} />
          <span>
            {t.form.consent}{" "}
            <Link href={privacyHref} className="text-teal-300 underline decoration-teal-300/40 underline-offset-2 hover:decoration-teal-300">{t.form.privacyLink}</Link>
          </span>
        </label>
        {err("consent") && <p id="consent-error" className="mt-1.5 text-xs text-rose-400">{err("consent")}</p>}
      </div>
      <button type="submit" disabled={state === "sending"} className={buttonClass({ size: "lg", className: "w-full sm:w-auto" })}>
        {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> {t.form.sending}</> : <>{t.form.submit} <Send className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

function Field({ id, label, error, hint, children }: { id: string; label: React.ReactNode; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-200">{label}</label>
        {hint && <span className="text-[11px] tabular-nums text-slate-500">{hint}</span>}
      </div>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
