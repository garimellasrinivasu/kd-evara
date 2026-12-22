"use client";
import { useEffect } from "react";

// Draws the gold line under headings as they scroll into view. Starts only after the page has finished loading
// (so it never touches the markup while React is still attaching to it) and is skipped for reduced motion.
export default function SiteFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const seen = new WeakSet<Element>();
    let mo: MutationObserver | undefined;
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.remove("fx-h"); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    const scan = () => {
      document.querySelectorAll(".rule").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave visible
        el.classList.add("fx-h");
        io.observe(el);
      });
    };
    const start = () => {
      timer = window.setTimeout(() => {
        scan();
        mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
        mo.observe(document.body, { childList: true, subtree: true });
      }, 400);
    };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { window.removeEventListener("load", start); window.clearTimeout(timer); io.disconnect(); mo?.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
