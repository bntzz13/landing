import { AntebicSymbol } from "@/components/brand/Logo";

/** Flowing light lines behind the hero (decorative, static). */
export function HeroWaves() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -right-[10%] top-[8%] h-[70%] w-[60%] rounded-full bg-violet-600/[0.13] blur-[120px]" />
      <div className="absolute -left-[10%] bottom-[-20%] h-[50%] w-[45%] rounded-full bg-violet-600/[0.12] blur-[120px]" />
      <div className="absolute bottom-[0%] right-[5%] h-[40%] w-[40%] rounded-full bg-teal-500/[0.08] blur-[120px]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hw-t" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#23C9B2" stopOpacity="0" />
            <stop offset="0.45" stopColor="#23C9B2" stopOpacity="0.55" />
            <stop offset="1" stopColor="#23C9B2" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="hw-v" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#795BFF" stopOpacity="0.5" />
            <stop offset="0.6" stopColor="#795BFF" stopOpacity="0.25" />
            <stop offset="1" stopColor="#795BFF" stopOpacity="0" />
          </linearGradient>
          <filter id="hw-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {/* upper right sweep */}
        <g fill="none">
          <path d="M620 40 C 900 70, 1130 120, 1440 40" stroke="url(#hw-t)" strokeWidth="5" filter="url(#hw-glow)" opacity="0.7" />
          <path d="M620 40 C 900 70, 1130 120, 1440 40" stroke="url(#hw-t)" strokeWidth="1.2" />
          <path d="M700 70 C 960 110, 1180 150, 1440 90" stroke="url(#hw-t)" strokeWidth="0.8" opacity="0.6" />
          {/* lower sweep */}
          <g transform="translate(0 30)">
          <path d="M0 760 C 300 640, 620 760, 900 700 S 1300 560, 1440 600" stroke="url(#hw-v)" strokeWidth="6" filter="url(#hw-glow)" opacity="0.6" />
          <path d="M0 760 C 300 640, 620 760, 900 700 S 1300 560, 1440 600" stroke="url(#hw-v)" strokeWidth="1.2" />
          <path d="M0 800 C 340 700, 660 800, 960 740 S 1320 620, 1440 650" stroke="url(#hw-t)" strokeWidth="1" opacity="0.7" />
          <path d="M200 820 C 500 740, 760 820, 1040 770 S 1340 680, 1440 700" stroke="url(#hw-t)" strokeWidth="0.7" opacity="0.4" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/** The brand symbol, large and lit, as the hero's protagonist. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-hidden>
      <div className="absolute inset-[18%] rounded-full bg-violet-500/25 blur-[80px]" />
      <div className="absolute bottom-[18%] left-[10%] h-[25%] w-[70%] rounded-full bg-teal-400/20 blur-[60px]" />
      <div className="animate-fade absolute inset-[10%] [filter:drop-shadow(0_0_24px_rgba(121,91,255,0.55))_drop-shadow(0_24px_50px_rgba(35,201,178,0.25))]">
        <AntebicSymbol className="h-full w-full" />
      </div>
      {/* floor reflection */}
      <div className="absolute bottom-[4%] left-[12%] h-px w-[76%] bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />
    </div>
  );
}
