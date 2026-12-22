"use client";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ to, decimals = 0, suffix = "", afterScroll = false }: { to: number; decimals?: number; suffix?: string; afterScroll?: boolean }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0;
    const run = () => {
      const t0 = performance.now(); const dur = 1800;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { run(); return; }
    // afterScroll: wait until the visitor has started scrolling AND the number is on screen
    let seen = false, scrolled = !afterScroll, started = false;
    const go = () => { if (!started && seen && scrolled) { started = true; run(); } };
    const onScroll = () => { scrolled = true; window.removeEventListener("scroll", onScroll); go(); };
    if (afterScroll) window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { seen = true; io.disconnect(); go(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}
