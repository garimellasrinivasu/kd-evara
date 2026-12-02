import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import { amenities, company, evaraFacts, project, villaImages } from "@/data/site";

export const metadata: Metadata = {
  title: "Evara Luxury Villas",
  description: "Evara: 111 HMDA approved luxury villas on 6.35 acres at Dundigal, Exit No. 5, Hyderabad. Elevating luxury living.",
};

export default function EvaraProject() {
  return (
    <div className="evara-page">
      <section className="ev-hero">
        <div className="wrap ev-hero-grid">
          <div>
            <h1 className="ev-h1">
              <Image className="ev-mark" src="/evara/evara-cream.png" alt="Evara, Elevating Luxury Living" width={800} height={712} priority />
            </h1>
            <p className="kicker kicker-cream">A Kalpavruksha Developers project</p>
            <p className="ev-copy">{project.intro}</p>
            <div className="btns">
              <a className="btn btn-cream" href="#enquire">Book a site visit</a>
              <Link className="btn btn-ghost" href="/brochure">Download brochure</Link>
            </div>
          </div>
          <div className="imgbox ev-photo">
            <Image src="/evara/villa-row-angle.jpg" alt="Evara villas, street view" fill sizes="(max-width:960px) 100vw, 560px" priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Project snapshot</p>
            <h2>At a glance</h2>
            <span className="rule" />
            <p className="lead">Contact: {company.phone} · {company.phone2}</p>
          </div>
          <table className="facts">
            <tbody>
              {evaraFacts.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td className={v === "To be added" ? "tbd" : ""}>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <p className="kicker dark">Villa elevations</p>
          <h2>Designed to elevate everyday living</h2>
          <span className="rule" />
          <div className="gal villas">
            {villaImages.map((g) => (
              <a key={g.src} href={g.src} target="_blank" rel="noopener noreferrer" className="imgbox">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width:960px) 100vw, 560px" />
              </a>
            ))}
          </div>
          <p className="caption">Elevations are artistic impressions and subject to change.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split center">
          <div className="imgbox big">
            <Image src="/evara/clubhouse.jpg" alt="Evara clubhouse elevation" fill sizes="(max-width:960px) 100vw, 560px" />
          </div>
          <div>
            <p className="kicker dark">Clubhouse</p>
            <h2>The Evara clubhouse</h2>
            <span className="rule" />
            <p className="lead">A premium clubhouse with a multipurpose hall, gym and indoor games, set within landscaped surroundings.</p>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">Amenities</p>
          <h2>Life at Evara</h2>
          <span className="rule mid" />
          <div className="grid4 amen">
            {amenities.map((a, i) => (
              <div key={`${a.t}-${i}`} className="amen-card">
                <span className="ico navy"><Icon name={a.icon} /></span>
                <strong>{a.t}</strong>
              </div>
            ))}
          </div>
          <p className="caption">Amenities are indicative and subject to approvals.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Location</p>
            <h2>Dundigal, Exit No. 5</h2>
            <span className="rule" />
            <p className="lead">{project.siteAddress}</p>
          </div>
          {project.mapEmbedUrl ? (
            <iframe className="map" title="Evara location" src={project.mapEmbedUrl} loading="lazy" />
          ) : (
            <div className="ph tall">Google Map to be added</div>
          )}
        </div>
      </section>

      <section id="enquire" className="section cream">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Enquire</p>
            <h2>Book a site visit</h2>
            <span className="rule" />
            <p className="lead">Share your details and we will call you back to fix a time.</p>
          </div>
          <div className="form-card"><LeadForm kind="visit" /></div>
        </div>
      </section>
    </div>
  );
}
