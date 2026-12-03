import Link from "next/link";
import { AntebicSymbol } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/button";

// Rendered inside the [locale] root layout. Bilingual on purpose: the locale is not known here.
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="text-center">
        <AntebicSymbol className="mx-auto h-14 w-14" />
        <p className="mt-8 font-display text-6xl font-extrabold text-paper">404</p>
        <p className="mt-3 text-slate-400">Página no encontrada · Page not found</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/es" className={buttonClass({ variant: "secondary" })}>Inicio</Link>
          <Link href="/en" className={buttonClass({ variant: "secondary" })}>Home</Link>
        </div>
      </div>
    </main>
  );
}
