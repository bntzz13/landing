import { AntebicSymbol } from "@/components/brand/Logo";

/**
 * Hero composition: the brand symbol, lit in violet and turquoise, sitting on a
 * precise construction grid. Business "nodes" around it express connection.
 */
export function HeroVisual({ tags }: { tags: { label: string; state: string; tone: string }[] }) {
  const tone = {
    teal: "bg-teal-400",
    violet: "bg-violet-400",
    amber: "bg-amber-400",
  };
  const positions = ["left-[2%] top-[18%]", "right-[0%] top-[42%]", "left-[8%] bottom-[12%]"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      {/* light */}
      <div className="absolute left-[18%] top-[22%] h-[55%] w-[45%] rounded-full bg-violet-500/30 blur-[90px]" />
      <div className="absolute bottom-[18%] right-[14%] h-[45%] w-[40%] rounded-full bg-teal-500/20 blur-[90px]" />
      {/* construction rings */}
      <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#795BFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#23C9B2" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="236" fill="none" stroke="rgb(244 245 250 / 0.06)" />
        <circle cx="260" cy="260" r="178" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="1100" strokeDashoffset="1100" style={{ animation: "draw 2.4s 0.3s cubic-bezier(0.22,1,0.36,1) forwards" }} />
        <circle cx="260" cy="260" r="120" fill="none" stroke="rgb(244 245 250 / 0.07)" strokeDasharray="2 6" />
        <line x1="24" y1="260" x2="496" y2="260" stroke="rgb(244 245 250 / 0.05)" />
        <line x1="260" y1="24" x2="260" y2="496" stroke="rgb(244 245 250 / 0.05)" />
        {[0, 72, 144, 216, 288].map((a) => {
          const r = (a * Math.PI) / 180;
          return <circle key={a} cx={260 + 178 * Math.cos(r)} cy={260 + 178 * Math.sin(r)} r="2.5" fill={a % 144 === 0 ? "#23C9B2" : "#795BFF"} className="animate-pulse-soft" style={{ animationDelay: `${a * 8}ms` }} />;
        })}
      </svg>
      {/* symbol */}
      <div className="absolute inset-[27%] drop-shadow-[0_20px_60px_rgba(121,91,255,0.45)]">
        <AntebicSymbol className="h-full w-full" />
      </div>
      {/* business nodes */}
      {tags.map((t, i) => (
        <div
          key={t.label}
          className={`animate-rise absolute ${positions[i]} rounded-xl border border-white/10 bg-night-850/80 px-3.5 py-2.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md`}
          style={{ animationDelay: `${600 + i * 180}ms` }}
        >
          <p className="text-[11px] text-slate-400">{t.label}</p>
          <p className="mt-0.5 flex items-center gap-2 text-[13px] font-medium text-paper">
            <span className={`h-1.5 w-1.5 rounded-full ${tone[t.tone as keyof typeof tone] ?? "bg-teal-400"}`} />
            {t.state}
          </p>
        </div>
      ))}
    </div>
  );
}
