import { Suspense } from "react";
import { Documents } from "@/components/ops/screens/Documents";

export default function Page() {
  return (
    <Suspense>
      <Documents />
    </Suspense>
  );
}
