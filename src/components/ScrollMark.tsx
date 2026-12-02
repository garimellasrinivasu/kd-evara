"use client";
import { useEffect, useRef } from "react";

// Large faint word that glides slowly sideways as the section scrolls through the viewport.
export default function ScrollMark({ text, range = 0.14 }: { text: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const x = (p - 0.5) * 2 * range * host.clientWidth;
      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [range]);

  return <div ref={ref} className="tv-mark" aria-hidden="true">{text}</div>;
}
