import { Suspense } from "react";
import { Incidents } from "@/components/ops/screens/Incidents";

export default function Page() {
  return (
    <Suspense>
      <Incidents />
    </Suspense>
  );
}
