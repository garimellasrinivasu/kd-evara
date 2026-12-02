"use client";
import { useEffect, useRef, useState } from "react";

export default function QuoteCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setShow(true); return; }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setShow(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={ref} className={`qcard${show ? " in" : ""}`}>
      <span className="qc-mark" aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <span className="qc-line" aria-hidden="true" />
      <figcaption><strong>{name}</strong><small>{role}</small></figcaption>
    </figure>
  );
}
