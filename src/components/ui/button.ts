import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger" | "teal" | "white" | "violetOutline";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-violet-500 text-white shadow-[0_0_0_1px_rgb(154_130_255/0.35),0_8px_24px_-8px_rgb(121_91_255/0.6)] hover:bg-violet-400",
  teal: "bg-teal-500 text-night-900 hover:bg-teal-400",
  white: "bg-paper text-night-900 shadow-[0_10px_30px_-10px_rgb(244_245_250/0.35)] hover:bg-white",
  violetOutline: "border border-violet-500/80 text-paper hover:border-violet-400 hover:bg-violet-500/10",
  secondary: "border border-white/10 bg-white/[0.04] text-paper hover:border-white/20 hover:bg-white/[0.08]",
  outline: "border border-white/15 text-paper hover:border-teal-400/60 hover:text-white",
  ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-paper",
  danger: "border border-rose-400/30 bg-rose-400/10 text-rose-400 hover:bg-rose-400/20",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[15px] rounded-xl",
};

export function buttonClass({ variant = "primary", size = "md", className }: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
