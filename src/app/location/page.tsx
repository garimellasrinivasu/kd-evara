import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { company, project } from "@/data/site";

export const metadata: Metadata = {
  title: "Location",
  description: "Evara location at Dundigal, Exit No. 5, Hyderabad.",
};

export default function Location() {
  return (
    <>
      <PageHero kicker="Location" title="Dundigal, Exit No. 5" sub="Evara is on the Outer Ring Road side of Hyderabad, at Dundigal Exit No. 5." />
      <section className="section">
        <div className="wrap split center">
          <div>
            <p className="kicker dark">Find us</p>
            <h2>Site address</h2>
            <span className="rule" />
            <p className="lead">{project.siteAddress}</p>
            <p className="lead">Call us: {company.phone} · {company.phone2}</p>
          </div>
          {project.mapEmbedUrl ? (
            <iframe className="map" title="Evara location" src={project.mapEmbedUrl} loading="lazy" />
          ) : (
            <div className="ph tall">Google Map to be added</div>
          )}
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">Around Evara</p>
          <h2>Location advantages</h2>
          <span className="rule mid" />
          <div className="lm-scroll">
            <a className="lm-fig" href="/evara/location-map.webp" target="_blank" rel="noopener" aria-label="Open the Evara location map in full size">
              <Image src="/evara/location-map.webp" alt="Map showing Evara at Dundigal, Exit No. 5, with nearby schools, colleges, hospitals and IT parks" width={2400} height={1028} sizes="(max-width:1200px) 100vw, 1140px" />
            </a>
          </div>
          <p className="lm-note">Map not to scale. Locations are indicative. Tap or click the map to open it full size.</p>
        </div>
      </section>
    </>
  );
}
