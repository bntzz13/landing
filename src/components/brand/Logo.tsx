import { useId } from "react";

/**
 * ANTEBIC symbol — folded-ribbon "A".
 * Light violet front leg, deeper violet back leg and a turquoise swoosh as the
 * crossbar ("Better connected"). Vector reconstruction of the brand reference.
 * No ® mark (registration not confirmed).
 */
export const symbolPaths = {
  back: "M53 10 H59.5 Q62.6 10 63.8 12.9 L91.4 87.6 Q92.6 92 88.4 92 H79.5 Q76.8 92 75.8 89.4 L50.5 22 Z",
  front: "M9 92 L41.6 12.9 Q42.9 10 46.1 10 H59.5 L25.5 92 Z",
  swoosh: "M6 92 C 13 77.5, 32 66.5, 58 63.6 C 69 62.4, 79 62.6, 88.5 63.8 C 73 65.4, 61 69.5, 52.5 76.5 C 46 82, 42.5 88, 37 92 Z",
};

export function AntebicSymbol({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`f-${id}`} x1="0.3" y1="1" x2="0.55" y2="0">
          <stop offset="0" stopColor="#6B3FF2" />
          <stop offset="0.55" stopColor="#9670FF" />
          <stop offset="1" stopColor="#C9A6FF" />
        </linearGradient>
        <linearGradient id={`b-${id}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#3A27A8" />
          <stop offset="0.5" stopColor="#5636D8" />
          <stop offset="1" stopColor="#8A62FF" />
        </linearGradient>
        <linearGradient id={`s-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#16B5A8" />
          <stop offset="0.55" stopColor="#22DCCB" />
          <stop offset="1" stopColor="#38F0E0" />
        </linearGradient>
      </defs>
      <path d={symbolPaths.back} fill={`url(#b-${id})`} />
      <path d={symbolPaths.front} fill={`url(#f-${id})`} />
      <path d={symbolPaths.swoosh} fill={`url(#s-${id})`} />
    </svg>
  );
}

export function AntebicLogo({
  className = "",
  showDescriptor = false,
  size = "md",
  product,
}: {
  className?: string;
  showDescriptor?: boolean;
  size?: "sm" | "md" | "lg";
  /** Replaces the descriptor with a product name (e.g. "Operations"). */
  product?: string;
}) {
  const sym = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const word = size === "lg" ? "text-[1.7rem]" : size === "sm" ? "text-[1.05rem]" : "text-[1.35rem]";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <AntebicSymbol className={`${sym} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-[0.02em] text-paper ${word}`}>ANTEBIC</span>
        {product ? (
          <span className="mt-[3px] text-[10.5px] font-medium tracking-[0.04em] text-slate-300">{product}</span>
        ) : (
          showDescriptor && (
            <span className="mt-[3px] font-display text-[6.8px] font-semibold tracking-[0.2em] text-slate-300">TECHNOLOGY &amp; BUSINESS SYSTEMS</span>
          )
        )}
      </span>
    </span>
  );
}
