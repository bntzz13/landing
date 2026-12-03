import { useId } from "react";

/**
 * ANTEBIC symbol — geometric "A".
 * Left stroke (violet) and right stroke (turquoise) are separated at the apex;
 * the crossbar acts as the connecting element ("Better connected").
 * Vector interpretation of the brand reference. No ® mark (registration not confirmed).
 */
export function AntebicSymbol({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`v-${id}`} x1="0" y1="1" x2="0.6" y2="0">
          <stop offset="0" stopColor="#6644F0" />
          <stop offset="1" stopColor="#9A82FF" />
        </linearGradient>
        <linearGradient id={`t-${id}`} x1="1" y1="1" x2="0.3" y2="0">
          <stop offset="0" stopColor="#18A693" />
          <stop offset="1" stopColor="#4CD8C4" />
        </linearGradient>
        <linearGradient id={`b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#795BFF" />
          <stop offset="1" stopColor="#23C9B2" />
        </linearGradient>
      </defs>
      {/* left stroke */}
      <path d="M4 58 L26.5 6 H37.5 L15 58 Z" fill={`url(#v-${id})`} />
      {/* right stroke, offset to create the apex gap */}
      <path d="M41.2 15.5 L60 58 H49 L35.8 27.6 Z" fill={`url(#t-${id})`} />
      {/* connecting bar */}
      <path d="M20.6 40 H43.4 L41 45.6 H18.2 Z" fill={`url(#b-${id})`} />
    </svg>
  );
}

export function AntebicLogo({
  className = "",
  showDescriptor = false,
  size = "md",
}: {
  className?: string;
  showDescriptor?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sym = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const word = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AntebicSymbol className={`${sym} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-[0.14em] text-paper ${word}`}>ANTEBIC</span>
        {showDescriptor && (
          <span className="mt-1 font-display text-[8.5px] font-semibold tracking-[0.26em] text-slate-400">
            TECHNOLOGY &amp; BUSINESS SYSTEMS
          </span>
        )}
      </span>
    </span>
  );
}
