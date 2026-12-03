"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Building2, FileCheck2, ListChecks, Users, SlidersHorizontal, Plus, Trash2, RotateCcw, ShieldAlert } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { companySectors, docTypes, invoiceStatuses, roles, type CompanySector, type DocType, type Role, type Settings as SettingsT } from "@/features/ops/domain/types";
import { fmt } from "@/features/ops/lib/format";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Avatar, Badge, Card, Field, Modal, PageHeader, Select, Toggle, invoiceStatusTone } from "../ui";
import { usePathname } from "next/navigation";

type Tab = "company" | "rules" | "statuses" | "users" | "preferences";
const icons = { company: Building2, rules: FileCheck2, statuses: ListChecks, users: Users, preferences: SlidersHorizontal };

export function Settings() {
  const { t } = useOps();
  const [tab, setTab] = useState<Tab>("company");
  const s = t.settings;
  // Deep link: /settings#preferences (used by the top bar profile link).
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (h in s.tabs) setTab(h as Tab);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [s.tabs]);
  return (
    <>
      <PageHeader title={s.title} subtitle={s.subtitle} />
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav aria-label={s.title} className="flex gap-1 overflow-x-auto lg:flex-col">
          {(Object.keys(s.tabs) as Tab[]).map((k) => {
            const Icon = icons[k];
            return (
              <button key={k} onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined} className={cn("flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors", tab === k ? "bg-white/[0.07] text-paper" : "text-slate-400 hover:bg-white/[0.04] hover:text-paper")}>
                <Icon className={cn("h-4 w-4", tab === k ? "text-violet-300" : "text-slate-500")} strokeWidth={1.8} /> {s.tabs[k]}
              </button>
            );
          })}
        </nav>
        <div className="min-w-0" id={tab}>
          {tab === "company" && <CompanyTab />}
          {tab === "rules" && <RulesTab />}
          {tab === "statuses" && <StatusesTab />}
          {tab === "users" && <UsersTab />}
          {tab === "preferences" && <PreferencesTab />}
        </div>
      </div>
    </>
  );
}

function CompanyTab() {
  const { state, t, updateSettings } = useOps();
  const { notify } = useToast();
  const c = t.settings.company;
  const [v, setV] = useState(state.settings.company);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dirty = JSON.stringify(v) !== JSON.stringify(state.settings.company);
  function save(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!v.name.trim()) err.name = t.common.fieldRequired;
    if (v.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.contactEmail)) err.contactEmail = t.common.invalidEmail;
    setErrors(err);
    if (Object.keys(err).length) return;
    updateSettings({ company: { ...v, name: v.name.trim() } });
    notify(t.common.saved);
  }
  return (
    <Card title={c.title} desc={c.desc}>
      <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label={c.name} htmlFor="co-name" error={errors.name}><input id="co-name" className="field" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} maxLength={120} /></Field>
        <Field label={c.taxId} htmlFor="co-tax"><input id="co-tax" className="field font-mono" value={v.taxId} onChange={(e) => setV({ ...v, taxId: e.target.value })} maxLength={30} /></Field>
        <Field label={c.address} htmlFor="co-addr" className="sm:col-span-2"><input id="co-addr" className="field" value={v.address} onChange={(e) => setV({ ...v, address: e.target.value })} maxLength={200} /></Field>
        <Field label={c.sector} htmlFor="co-sector"><Select id="co-sector" size="md" label={c.sector} value={v.sector} onChange={(x) => setV({ ...v, sector: x as CompanySector })} options={companySectors.map((x) => ({ value: x, label: t.companySector[x] }))} /></Field>
        <Field label={c.email} htmlFor="co-email" error={errors.contactEmail} hint={t.settings.users.emailDomain}><input id="co-email" type="email" className="field" value={v.contactEmail} onChange={(e) => setV({ ...v, contactEmail: e.target.value })} maxLength={120} /></Field>
        <div className="flex justify-end gap-2 sm:col-span-2">
          {dirty && <button type="button" className={buttonClass({ variant: "ghost" })} onClick={() => setV(state.settings.company)}>{t.common.cancel}</button>}
          <button type="submit" disabled={!dirty} className={buttonClass()}>{t.common.saveChanges}</button>
        </div>
      </form>
    </Card>
  );
}

function RulesTab() {
  const { state, t, updateSettings, index } = useOps();
  const { notify } = useToast();
  const r = t.settings.rules;
  const rules = state.settings.docRules;
  const save = (docRules: SettingsT["docRules"]) => updateSettings({ docRules });
  return (
    <Card title={r.title} desc={r.desc} bodyClass="p-0" actions={
      <button className={buttonClass({ variant: "secondary", size: "sm" })} onClick={() => { save([...rules, { id: `r-${Date.now().toString(36)}`, docType: "deliveryNote", required: true, appliesTo: "all" }]); notify(t.common.saved); }}>
        <Plus className="h-3.5 w-3.5" /> {r.addRule}
      </button>
    }>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-[13.5px]">
          <thead className="border-b border-white/[0.07] text-left text-[11.5px] uppercase tracking-wider text-slate-400">
            <tr><th className="px-5 py-3 font-medium">{r.docType}</th><th className="px-5 py-3 font-medium">{r.appliesTo}</th><th className="px-5 py-3 font-medium">{r.required}</th><th className="px-5 py-3"><span className="sr-only">{t.common.actions}</span></th></tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td className="px-5 py-3"><Select label={r.docType} value={rule.docType} onChange={(v) => { save(rules.map((x) => (x.id === rule.id ? { ...x, docType: v as DocType } : x))); notify(t.common.saved); }} className="w-48" options={docTypes.map((d) => ({ value: d, label: t.docType[d] }))} /></td>
                <td className="px-5 py-3"><Select label={r.appliesTo} value={rule.appliesTo} onChange={(v) => { save(rules.map((x) => (x.id === rule.id ? { ...x, appliesTo: v } : x))); notify(t.common.saved); }} className="w-56" options={[{ value: "all", label: r.allClients }, ...state.clients.map((c) => ({ value: c.id, label: c.name }))]} /></td>
                <td className="px-5 py-3"><Toggle label={`${r.required}: ${t.docType[rule.docType]} · ${rule.appliesTo === "all" ? r.allClients : index.clients.get(rule.appliesTo)?.name}`} checked={rule.required} onChange={(v) => { save(rules.map((x) => (x.id === rule.id ? { ...x, required: v } : x))); notify(t.common.saved); }} /></td>
                <td className="px-5 py-3 text-right"><button onClick={() => { save(rules.filter((x) => x.id !== rule.id)); notify(r.removed, "info"); }} className="rounded-md p-1.5 text-slate-500 hover:bg-rose-400/10 hover:text-rose-300" aria-label={`${t.common.delete} ${t.docType[rule.docType]}`}><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function StatusesTab() {
  const { state, t, updateSettings } = useOps();
  const { notify } = useToast();
  const st = t.settings.statuses;
  return (
    <Card title={st.title} desc={st.desc} bodyClass="p-0">
      <ol className="divide-y divide-white/[0.05]">
        {invoiceStatuses.map((s, i) => (
          <li key={s} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
            <span className="w-6 font-display text-xs tabular-nums text-slate-500">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0 flex-1">
              <Badge tone={invoiceStatusTone[s]}>{t.invoiceStatus[s]}</Badge>
              <p className="mt-1.5 text-[13px] text-slate-400">{t.invoiceStatusDesc[s]}</p>
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-400">
              {st.target}
              <input
                type="number" min={0} max={365} className="field h-9 w-20 py-0 text-right tabular-nums"
                value={state.settings.statusTargets[s]}
                onChange={(e) => {
                  const n = Math.max(0, Math.min(365, Math.round(Number(e.target.value) || 0)));
                  updateSettings({ statusTargets: { ...state.settings.statusTargets, [s]: n } });
                }}
                onBlur={() => notify(t.common.saved)}
              />
            </label>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function UsersTab() {
  const { state, t, locale, addUser, updateUser, removeUser } = useOps();
  const { notify } = useToast();
  const u = t.settings.users;
  const [open, setOpen] = useState(false);
  const [v, setV] = useState({ name: "", email: "", role: "operator" as Role });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const current = state.settings.preferences.currentUserId;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!v.name.trim()) err.name = t.common.fieldRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) err.email = t.common.invalidEmail;
    setErrors(err);
    if (Object.keys(err).length) return;
    addUser({ name: v.name.trim(), email: v.email.trim(), role: v.role, active: true });
    notify(fmt(u.added, { n: v.name.trim() }));
    setOpen(false);
    setV({ name: "", email: "", role: "operator" });
  }
  return (
    <>
      <Card title={u.title} desc={u.desc} bodyClass="p-0" actions={<button className={buttonClass({ size: "sm" })} onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> {u.add}</button>}>
        <ul className="divide-y divide-white/[0.05]">
          {state.users.map((user) => (
            <li key={user.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
              <Avatar name={user.name} className="h-9 w-9 text-xs" />
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-medium text-paper">{user.name}{user.id === current && <span className="ml-2 text-[11px] font-normal text-violet-300">· {t.app.signedInAs}</span>}</p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
              <Select label={u.role} value={user.role} onChange={(x) => { updateUser(user.id, { role: x as Role }); notify(t.common.saved); }} className="w-40" options={roles.map((r) => ({ value: r, label: t.role[r] }))} />
              <span className="flex items-center gap-2 text-xs text-slate-400">
                <Toggle label={`${u.active}: ${user.name}`} checked={user.active} onChange={(x) => { updateUser(user.id, { active: x }); notify(t.common.saved); }} />
                <span className="w-14">{user.active ? u.active : u.inactive}</span>
              </span>
              <button
                onClick={() => { if (user.id === current) return notify(u.cannotRemoveSelf, "warning"); removeUser(user.id); notify(u.removed, "info"); }}
                className="rounded-md p-1.5 text-slate-500 hover:bg-rose-400/10 hover:text-rose-300" aria-label={`${t.common.delete} ${user.name}`}
              ><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
        <div className="grid gap-3 border-t border-white/[0.06] p-5 sm:grid-cols-3">
          {roles.map((r) => (
            <div key={r} className="rounded-lg bg-white/[0.03] p-3">
              <p className="text-[13px] font-medium text-paper">{t.role[r]}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.roleDesc[r]}</p>
            </div>
          ))}
        </div>
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={u.add} closeLabel={t.common.close} size="sm" footer={<><button className={buttonClass({ variant: "secondary" })} onClick={() => setOpen(false)}>{t.common.cancel}</button><button type="submit" form="user-form" className={buttonClass()}>{t.common.create}</button></>}>
        <form id="user-form" onSubmit={submit} noValidate className="space-y-4">
          <Field label={u.name} htmlFor="us-name" error={errors.name}><input id="us-name" className="field" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} maxLength={80} /></Field>
          <Field label={u.email} htmlFor="us-email" error={errors.email} hint={u.emailDomain}><input id="us-email" type="email" className="field" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} placeholder={locale === "es" ? "nombre@example.com" : "name@example.com"} maxLength={120} /></Field>
          <Field label={u.role} htmlFor="us-role"><Select id="us-role" size="md" label={u.role} value={v.role} onChange={(x) => setV({ ...v, role: x as Role })} options={roles.map((r) => ({ value: r, label: t.role[r] }))} /></Field>
        </form>
      </Modal>
    </>
  );
}

function PreferencesTab() {
  const { state, t, locale, updateSettings, resetDemo } = useOps();
  const { notify } = useToast();
  const pathname = usePathname() ?? "";
  const p = t.settings.preferences;
  const prefs = state.settings.preferences;
  const [confirm, setConfirm] = useState(false);
  const set = (patch: Partial<SettingsT["preferences"]>) => { updateSettings({ preferences: { ...prefs, ...patch } }); notify(t.common.saved); };
  const row = "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between";
  return (
    <div className="space-y-4">
      <Card title={p.title} bodyClass="divide-y divide-white/[0.05] px-5">
        <div className={row}>
          <p className="text-[13.5px] text-slate-200">{p.language}</p>
          <div className="flex rounded-lg border border-white/10 p-0.5">
            {locales.map((l: Locale) => (
              <Link key={l} href={switchLocalePath(pathname, l)} aria-current={l === locale ? "true" : undefined} className={cn("rounded-md px-3 py-1 text-[13px]", l === locale ? "bg-white/10 text-paper" : "text-slate-400 hover:text-paper")}>{localeNames[l]}</Link>
            ))}
          </div>
        </div>
        <div className={row}>
          <p className="text-[13.5px] text-slate-200">{p.density}</p>
          <div className="flex rounded-lg border border-white/10 p-0.5">
            {(["comfortable", "compact"] as const).map((d) => (
              <button key={d} onClick={() => set({ density: d })} aria-pressed={prefs.density === d} className={cn("rounded-md px-3 py-1 text-[13px]", prefs.density === d ? "bg-white/10 text-paper" : "text-slate-400 hover:text-paper")}>{p[d]}</button>
            ))}
          </div>
        </div>
        <div className={row}>
          <label htmlFor="pf-size" className="text-[13.5px] text-slate-200">{p.pageSize}</label>
          <Select id="pf-size" label={p.pageSize} value={String(prefs.pageSize)} onChange={(v) => set({ pageSize: Number(v) })} className="w-28" options={[10, 15, 25, 50].map((n) => ({ value: String(n), label: String(n) }))} />
        </div>
        <div className={row}>
          <label htmlFor="pf-toast" className="text-[13.5px] text-slate-200">{p.toastSeconds}</label>
          <Select id="pf-toast" label={p.toastSeconds} value={String(prefs.toastSeconds)} onChange={(v) => set({ toastSeconds: Number(v) })} className="w-28" options={[3, 4, 6, 8].map((n) => ({ value: String(n), label: `${n} s` }))} />
        </div>
        <div className={row}>
          <div>
            <label htmlFor="pf-user" className="text-[13.5px] text-slate-200">{p.currentUser}</label>
            <p className="text-xs text-slate-500">{p.currentUserDesc}</p>
          </div>
          <Select id="pf-user" label={p.currentUser} value={prefs.currentUserId} onChange={(v) => set({ currentUserId: v })} className="w-56" options={state.users.filter((u) => u.active).map((u) => ({ value: u.id, label: `${u.name} · ${t.role[u.role]}` }))} />
        </div>
      </Card>
      <Card title={p.dangerZone}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-[13px] text-slate-400"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /> {p.dangerText}</p>
          <button className={buttonClass({ variant: "danger", size: "sm" })} onClick={() => setConfirm(true)}><RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDemo}</button>
        </div>
      </Card>
      <Modal open={confirm} onClose={() => setConfirm(false)} title={t.app.resetConfirmTitle} closeLabel={t.common.close} size="sm" footer={<><button className={buttonClass({ variant: "secondary" })} onClick={() => setConfirm(false)}>{t.common.cancel}</button><button className={buttonClass({ variant: "danger" })} onClick={() => { resetDemo(); setConfirm(false); }}>{t.app.resetDemo}</button></>}>
        <p className="text-sm text-slate-300">{t.app.resetConfirmText}</p>
      </Modal>
    </div>
  );
}
