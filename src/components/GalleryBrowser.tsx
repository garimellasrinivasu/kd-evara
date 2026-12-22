"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";

export type GalleryItem = { type: "image" | "video"; src: string; poster?: string; alt: string; caption: string };
export type GalleryCategory = { slug: string; label: string; title: string; desc?: string; items: GalleryItem[] };

export default function GalleryBrowser({ categories }: { categories: GalleryCategory[] }) {
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const shown = useMemo(() => (tab === "all" ? categories : categories.filter((c) => c.slug === tab)), [tab, categories]);
  // flat list of what is on screen, used by the lightbox
  const flat = useMemo(() => shown.flatMap((c) => c.items), [shown]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + flat.length) % flat.length)), [flat.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  let n = -1;
  const cur = open !== null ? flat[open] : null;

  return (
    <>
      <div className="gb-tabs" role="tablist" aria-label="Gallery categories">
        {[{ slug: "all", label: "All" }, ...categories].map((c) => (
          <button key={c.slug} role="tab" aria-selected={tab === c.slug} className={`gb-tab${tab === c.slug ? " on" : ""}`} onClick={() => { setTab(c.slug); setOpen(null); }}>
            {c.label}
          </button>
        ))}
      </div>

      {shown.map((c) => (
        <div className="gb-group" key={c.slug}>
          <div className="gb-head">
            <h2>{c.title}</h2>
            {c.desc && <p>{c.desc}</p>}
          </div>
          <div className="gb-grid">
            {c.items.map((it) => {
              n += 1;
              const idx = n;
              const thumb = it.type === "video" ? it.poster : it.src;
              return (
                <button key={it.src} type="button" className="gb-item" style={{ position: "relative", overflow: "hidden" }} onClick={() => setOpen(idx)} aria-label={`Open ${it.caption}`}>
                  {thumb ? (
                    <Image src={thumb} alt={it.alt} fill sizes="(max-width:760px) 100vw, (max-width:1100px) 50vw, 33vw" />
                  ) : (
                    <video src={it.src} muted playsInline preload="metadata" aria-hidden="true" />
                  )}
                  {it.type === "video" && (
                    <span className="gb-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                    </span>
                  )}
                  <span className="gb-cap">{it.type === "video" ? "Video · " : ""}{it.caption}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {cur && (
        <div className="gb-lb" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={close}>
          <button className="gb-x" onClick={close} aria-label="Close">×</button>
          {flat.length > 1 && <button className="gb-nav gb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">‹</button>}
          <div className="gb-stage" onClick={(e) => e.stopPropagation()}>
            {cur.type === "video" ? (
              <video key={cur.src} src={cur.src} poster={cur.poster} controls autoPlay playsInline />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={cur.src} src={cur.src} alt={cur.alt} />
            )}
            <p>{cur.caption}<span>{(open ?? 0) + 1} / {flat.length}</span></p>
          </div>
          {flat.length > 1 && <button className="gb-nav gb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">›</button>}
        </div>
      )}
    </>
  );
}
