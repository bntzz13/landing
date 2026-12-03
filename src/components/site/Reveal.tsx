"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/** Discreet reveal-on-scroll. Content is visible without JS and with reduced motion. */
export function Reveal({ children, className, delay = 0, as: Tag = "div", id }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" | "article"; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Comp = Tag as "div";
  return (
    <Comp id={id} ref={ref as React.RefObject<HTMLDivElement>} className={cn(className)} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Comp>
  );
}
