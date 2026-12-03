/**
 * CSV export (RFC 4180) with protection against CSV/formula injection:
 * cells starting with = + - @ tab or CR are prefixed with a quote so that
 * spreadsheet apps do not execute them as formulas.
 */
export function toCsv(headers: string[], rows: (string | number | undefined | null)[][], sep = ";") {
  const cell = (v: string | number | undefined | null) => {
    let s = v === undefined || v === null ? "" : String(v);
    if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /["\n\r;,]/.test(s) || s.includes(sep) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers, ...rows].map((r) => r.map(cell).join(sep)).join("\r\n");
}

export function downloadCsv(filename: string, csv: string) {
  // BOM so Excel opens UTF-8 accents correctly
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function csvName(base: string) {
  return `antebic-demo-${base}-${new Date().toISOString().slice(0, 10)}.csv`;
}
