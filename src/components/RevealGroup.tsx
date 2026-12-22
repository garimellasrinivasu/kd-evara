"use client";
import { useEffect, useRef, useState } from "react";

// Children rise into place one after another when the group scrolls into view.
export default function RevealGroup({ children, className = "", threshold = 0.15 }: { children: React.ReactNode; className?: string; threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    setArmed(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return <div ref={ref} className={`${className}${armed ? " rg-armed" : ""}${shown ? " rg-in" : ""}`}>{children}</div>;
}
