import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import { clubhousePhotos, FALLBACK_IMAGE } from "@/data/gallery";
import { amenities, company, evaraFacts, locationAdvantages, project, villaImages } from "@/data/site";

export const metadata: Metadata = {
  title: "Evara Luxury Villas",
  description: "Evara: 111 HMDA approved luxury villas on 6.35 acres at Dundigal, Exit No. 5, Hyderabad. Elevating luxury living.",
};

export default function EvaraProject() {
  return (
    <div className="evara-page">
      <section className="ev-hero">
        <div className="ev-bg" aria-hidden="true">
          <Image src={project.hero} alt="" fill sizes="1280px" quality={95} priority unoptimized />
        </div>
        <div className="ev-shade" aria-hidden="true" />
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
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Project snapshot</p>
            <h2>At a glance</h2>
            <span className="rule" />
            <p className="lead">The key facts about Evara, in one place.</p>
            <div className="glance-cta">
              <a className="btn btn-gold" href="#enquire">Book a site visit</a>
              <a className="btn btn-outline" href={`tel:${company.phone.replace(/\s/g, "")}`}>Call {company.phone}</a>
            </div>
            <p className="glance-alt">Or call <a href={`tel:${company.phone2.replace(/\s/g, "")}`}>{company.phone2}</a></p>
          </div>
          <table className="facts">
            <tbody>
              {evaraFacts.filter(([, v]) => v !== "To be added").map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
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
            <Image src={clubhousePhotos()[0]?.src ?? FALLBACK_IMAGE} alt="Evara clubhouse elevation" fill sizes="(max-width:960px) 100vw, 560px" />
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
            <h2>Dundigal</h2>
            <span className="rule" />
          </div>
          <iframe className="map" title="Map showing the location of Kalpavruksha Evara" src={project.mapEmbedUrl} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">Around Evara</p>
          <h2>Location advantages</h2>
          <span className="rule mid" />
          <div className="lm-scroll lm-big">
            <div className="lm-fig">
              <Image src="/evara/location-map.webp" alt="Map showing Evara at Dundigal, Exit No. 5, with nearby schools, colleges, hospitals and IT parks" width={2400} height={1028} sizes="2400px" quality={100} unoptimized />
            </div>
          </div>
          <ul className="la-list">
            {locationAdvantages.map(([t, d]) => (
              <li key={d}><strong>{t}</strong><span>{d}</span></li>
            ))}
          </ul>
          <p className="lm-note">Map not to scale. Locations are indicative. Swipe sideways on small screens to see the full map.</p>
        </div>
      </section>

      <section id="enquire" className="section">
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
