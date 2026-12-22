"use client";
import { useEffect, useRef, useState } from "react";

type Tab = { id: string; label: string; count: number };

// Sticky project switcher: a gold-edged pill glides to the section you are reading, and clicking scrolls smoothly to it.
export default function ProjectTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lock = useRef(0);

  // follow the page as it scrolls
  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const onScroll = () => {
      if (Date.now() < lock.current) return;
      const line = window.innerHeight * 0.38;
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [tabs]);

  // slide the pill under the active tab
  useEffect(() => {
    const place = () => {
      const a = refs.current[active], r = rail.current;
      if (!a || !r) return;
      setPill({ x: a.offsetLeft, w: a.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActive(id);
    lock.current = Date.now() + 900;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="pt-rail" ref={rail} role="tablist" aria-label="Project categories">
      {pill && <span className="pt-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
      {tabs.map((t) => (
        <a key={t.id} href={`#${t.id}`} role="tab" aria-selected={active === t.id} className={`pt-tab${active === t.id ? " on" : ""}`} ref={(el) => { refs.current[t.id] = el; }} onClick={(e) => go(e, t.id)}>
          <span>{t.label}</span>
        </a>
      ))}
    </div>
  );
}
