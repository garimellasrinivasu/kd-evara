import type { Metadata } from "next";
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
            <p className="lead tbd">Connectivity, schools, hospitals and distances will be added here.</p>
            <p className="lead">Call us: {company.phone} · {company.phone2}</p>
          </div>
          {project.mapEmbedUrl ? (
            <iframe className="map" title="Evara location" src={project.mapEmbedUrl} loading="lazy" />
          ) : (
            <div className="ph tall">Google Map to be added</div>
          )}
        </div>
      </section>
    </>
  );
}
