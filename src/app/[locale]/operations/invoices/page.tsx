import { Suspense } from "react";
import { Invoices } from "@/components/ops/screens/Invoices";

export default function InvoicesPage() {
  return (
    <Suspense>
      <Invoices />
    </Suspense>
  );
}
