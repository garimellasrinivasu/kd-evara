"use client";
import { useEffect, useRef, useState } from "react";
import RevealGroup from "./RevealGroup";

type Fig = { v: string; l: string };
const parse = (v: string) => {
  const m = v.match(/^([\d.]+)(.*)$/);
  if (!m) return { to: 0, dec: 0, suf: v, plain: true };
  return { to: parseFloat(m[1]), dec: m[1].includes(".") ? m[1].split(".")[1].length : 0, suf: m[2], plain: false };
};

// All milestone numbers start together (after the visitor scrolls and the cards are on screen)
// and finish together, on one shared timeline with a gentle ease-out.
export default function MilestoneGrid({ figures }: { figures: Fig[] }) {
  const items = figures.map((f) => ({ ...f, ...parse(f.v) }));
  const [p, setP] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setP(1); return; }
    let raf = 0, seen = false, scrolled = false, started = false;
    const run = () => {
      const t0 = performance.now(), dur = 2400;
      const tick = (t: number) => {
        const x = Math.min(1, (t - t0) / dur);
        setP(1 - Math.pow(1 - x, 4)); // ease-out quart: quick start, soft landing
        if (x < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!started && seen && scrolled) { started = true; run(); } };
    const onScroll = () => { scrolled = true; window.removeEventListener("scroll", onScroll); go(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setP(1); return; }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { seen = true; io.disconnect(); go(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref}>
      <RevealGroup className="ms-grid four ms-sync">
        {items.map((f) => (
          <div key={f.l} className="stat small ms-fig">
            <span className="dash" />
            <strong>{f.plain ? f.v : `${(f.to * p).toFixed(f.dec)}${f.suf}`}</strong>
            <small>{f.l}</small>
          </div>
        ))}
      </RevealGroup>
    </div>
  );
}
