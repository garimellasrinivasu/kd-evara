"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import GalleryBrowser, { type GalleryCategory } from "./GalleryBrowser";

export type GalleryProject = {
  slug: string;
  name: string;
  short?: string;
  status: "ongoing" | "completed";
  place: string;
  cover: string | null;
  href: string;
  categories: GalleryCategory[];
};

const count = (p: GalleryProject) => p.categories.reduce((n, c) => n + c.items.length, 0);
const groups: { key: "ongoing" | "completed"; label: string }[] = [
  { key: "ongoing", label: "Ongoing" },
  { key: "completed", label: "Completed" },
];

// Gallery landing: project chips plus cover cards. Opening a project shows its own category gallery.
export default function GalleryHub({ projects }: { projects: GalleryProject[] }) {
  const [active, setActive] = useState("all");

  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.replace("#", ""));
      setActive(projects.some((p) => p.slug === h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [projects]);

  const go = (slug: string) => {
    setActive(slug);
    try { history.replaceState(null, "", slug === "all" ? window.location.pathname : `#${slug}`); } catch { /* ignore */ }
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cur = projects.find((p) => p.slug === active);

  return (
    <>
      {!cur && groups.map((g) => {
        const list = projects.filter((p) => p.status === g.key);
        if (!list.length) return null;
        return (
          <section className="gh-sec" key={g.key}>
            <div className="gh-head"><h2>{g.label} projects</h2><span className="rule" /></div>
            <div className="gh-grid">
              {list.map((p) => (
                <button key={p.slug} type="button" className="gh-card" onClick={() => go(p.slug)} aria-label={`Open the ${p.name} gallery`}>
                  <span className="gh-img">
                    {p.cover ? <Image src={p.cover} alt={p.name} fill sizes="(max-width:760px) 100vw, (max-width:1100px) 50vw, 33vw" /> : <span className="gh-soon">Photos coming soon</span>}
                    <span className={`gh-badge ${p.status}`}>{p.status === "ongoing" ? "Ongoing" : "Completed"}</span>
                  </span>
                  <span className="gh-body">
                    <strong>{p.name}</strong>
                    <small>{p.place}</small>
                    <span className="gh-meta">{count(p) > 0 ? `${count(p)} photos and videos` : "Coming soon"}<i aria-hidden="true">→</i></span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })}

      {cur && (
        <section className="gh-proj" key={cur.slug}>
          <div className="gh-ph">
            <button type="button" className="gh-back" onClick={() => go("all")}>← All projects</button>
            <div>
              <span className={`gh-badge inline ${cur.status}`}>{cur.status === "ongoing" ? "Ongoing" : "Completed"}</span>
              <h2>{cur.name}</h2>
              <p>{cur.place}</p>
            </div>
            <Link className="btn btn-outline-dark" href={cur.href}>View project details</Link>
          </div>
          {count(cur) > 0 ? (
            <GalleryBrowser categories={cur.categories} />
          ) : (
            <div className="gh-empty">
              <strong>Photographs coming soon</strong>
              <p>We are preparing the gallery for this project. Please check back shortly.</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
