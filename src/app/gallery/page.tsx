import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Gallery of Evara villas, entrance and clubhouse at Dundigal, Hyderabad.",
};

const photos = [
  { src: "/evara/villa-row-front.jpg", alt: "Row of Evara villas, front view", cap: "Villa row", wide: true },
  { src: "/evara/entrance.jpg", alt: "Evara entrance", cap: "Entrance" },
  { src: "/evara/clubhouse.jpg", alt: "Evara clubhouse", cap: "Clubhouse" },
  { src: "/evara/villa-single-a.jpg", alt: "Evara villa with balcony", cap: "Villa elevation" },
  { src: "/evara/villa-single-b.jpg", alt: "Evara villa, front view", cap: "Villa front view" },
  { src: "/evara/villa-row-angle.jpg", alt: "Evara villas, street view", cap: "Streetscape", wide: true },
];

export default function Gallery() {
  return (
    <>
      <PageHero kicker="Gallery" title="A glimpse of Evara" sub="Villa elevations, entrance and clubhouse at Dundigal, Hyderabad." />
      <section className="section">
        <div className="wrap">
          <div className="gpage">
            {photos.map((g) => (
              <a
                key={g.src}
                href={g.src}
                target="_blank"
                rel="noopener noreferrer"
                className={`gp-item${g.wide ? " gp-wide" : ""}`}
                style={{ position: "relative", overflow: "hidden", display: "block" }}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(max-width:760px) 100vw, 50vw" />
                <span className="gp-cap">{g.cap}</span>
              </a>
            ))}
          </div>
          <p className="caption">Images are artist’s impressions and are subject to change. For illustration only.</p>
        </div>
      </section>
    </>
  );
}
