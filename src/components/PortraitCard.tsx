"use client";
import { useEffect, useRef, useState } from "react";

// Slides in from the left when scrolled into view; a gold line then draws under the name.
export default function PortraitCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setShow(true); return; }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setShow(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`portrait-card pc-anim${show ? " in" : ""}`}>{children}</div>;
}
