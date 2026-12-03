"use client";

import type { Locale } from "@/i18n/config";
import type { OpsDictionary } from "@/i18n/ops";
import { ToastProvider } from "@/components/ui/Toast";
import { OpsProvider } from "@/features/ops/state/OpsProvider";
import { OpsShell } from "./OpsShell";

export function OpsClientRoot({ children, locale, t }: { children: React.ReactNode; locale: Locale; t: OpsDictionary }) {
  return (
    <ToastProvider closeLabel={t.common.close}>
      <OpsProvider locale={locale} t={t}>
        <OpsShell>{children}</OpsShell>
      </OpsProvider>
    </ToastProvider>
  );
}
