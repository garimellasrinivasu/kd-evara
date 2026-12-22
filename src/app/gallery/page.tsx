import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryHub, { type GalleryProject } from "@/components/GalleryHub";
import type { GalleryCategory } from "@/components/GalleryBrowser";
import generated from "@/data/gallery.generated.json";
import { villaElevations } from "@/data/gallery";
import { completedProjects, otherOngoing } from "@/data/projects";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs and drone footage from the ongoing and completed projects of Kalpavruksha Developers.",
};

const short: Record<string, string> = {
  "sri-nivasam": "Sri Nivasam",
  "praneeth-pranav-blooms": "Blooms",
  "sri-ganapathy-sachchidhananda-ashram": "Ashram",
  "abbkn-satram": "Satram",
  "sri-rajarajeshwari-shakthi-panchayatana-temple": "Temple",
};

export default function Gallery() {
  const synced = (generated as { categories: GalleryCategory[] }).categories;
  // Evara comes from the synced Desktop folder, construction update first
  const evaraCats = [...synced.filter((c) => c.slug.startsWith("construction")), ...synced.filter((c) => !c.slug.startsWith("construction"))];

  const projects: GalleryProject[] = [
    { slug: "evara", name: "Kalpavruksha’s EVARA", short: "EVARA", status: "ongoing", place: "Dundigal, Exit No. 5, Hyderabad", cover: villaElevations()[0]?.src ?? null, href: "/project/evara", categories: evaraCats },
    ...otherOngoing.map((o): GalleryProject => ({ slug: o.slug, name: o.name, short: "Arcadia Premium", status: "ongoing", place: o.place, cover: o.hero || null, href: "/project#ongoing", categories: [] })),
    ...completedProjects.map((c): GalleryProject => ({
      slug: c.slug, name: c.name, short: short[c.slug], status: "completed", place: c.location, cover: c.hero || null, href: `/project/${c.slug}`,
      categories: c.gallery.length ? [{ slug: "photos", label: "Photos", title: c.name, desc: `${c.type} · ${c.location}`, items: c.gallery.map((g) => ({ type: "image" as const, src: g.src, alt: g.alt, caption: c.name })) }] : [],
    })),
  ];

  return (
    <>
      <PageHero kicker="Gallery" title="Our Projects in Pictures" sub="Photographs and drone footage from our ongoing and completed projects." />
      <section className="section">
        <div className="wrap">
          <GalleryHub projects={projects} />
          <p className="caption">Renders and elevations are artist’s impressions, subject to change and for illustration only. Drone videos and construction photographs are actual site footage.</p>
        </div>
      </section>
    </>
  );
}
