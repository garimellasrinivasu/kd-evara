import MapLink from "@/components/MapLink";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { eastVillas, westVillas, clubhousePhotos, villaElevations } from "@/data/gallery";
import HeroVideo from "@/components/HeroVideo";
import MosaicReveal from "@/components/MosaicReveal";
import Testimonials from "@/components/Testimonials";
import { company, project, heroVideos, heroPoster, homeAbout, homeStory } from "@/data/site";


// Five photos for the home "Glimpse" mosaic, taken from the synced Desktop folder
function mosaicPhotos() {
  const e = eastVillas(), w = westVillas(), c = clubhousePhotos();
  const picks = [
    { p: e[0], cap: "East villas" }, { p: w[0], cap: "West villas" }, { p: c[0], cap: "Clubhouse" },
    { p: e[2] ?? e[1], cap: "East villas" }, { p: w[1] ?? e[1], cap: "West villas" },
  ];
  const used = new Set<string>();
  const spare = villaElevations();
  const cls = ["m-a", "m-b", "m-c", "m-d", "m-e"];
  return picks.map((x, i) => {
    let p = x.p && !used.has(x.p.src) ? x.p : spare.find((s) => !used.has(s.src));
    if (!p) return null;
    used.add(p.src);
    return { src: p.src, alt: p.alt, cap: x.cap, cls: cls[i] };
  }).filter((x): x is { src: string; alt: string; cap: string; cls: string } => !!x);
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVideo sources={heroVideos} poster={heroPoster} />
        <div className="hero-shade" />
        <aside className="hero-update" aria-label="Construction update">
          <i className="hu-dot" aria-hidden="true" />
          <span className="hu-body">
            <b className="hu-name">Kalpavruksha’s Evara</b>
            <em className="hu-month">November 2026 Construction Update</em>
          </span>
        </aside>
        <div className="hero-main">
        <div className="wrap hero-grid">
          <div>
            <h1 className="lux-title"><span>Building</span><em>Beyond</em></h1>
            <span className="lux-rule" aria-hidden="true" />
            <p className="lux-sub">Driven by vision. Defined by quality. Built for generations.</p>
            <div className="btns">
              <Link className="btn btn-gold" href="/project/evara">Explore Evara</Link>
              <Link className="btn btn-ghost" href="/project#ongoing">Explore Other Projects</Link>
            </div>
          </div>
        </div>
          <a className="scroll-cue" href="#about-home" aria-label="Scroll to explore">
            <span className="sc-label">Scroll to explore</span>
            <span className="sc-mouse" aria-hidden="true"><span className="sc-dot" /></span>
            <span className="sc-chev" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section" id="about-home">
        <div className="wrap split">
          <div>
            <p className="kicker dark">About {company.name}</p>
            <h2>Turning Dreams into Addresses</h2>
            <span className="rule" />
            {homeAbout.map((t, i) => (<p key={i} className="lead">{t}</p>))}
            <Link className="btn btn-outline-dark" href="/about">Our story & experience</Link>
          </div>
          <figure className="about-photo">
            <div className="ap-frame" aria-hidden="true" />
            <div className="ap-img">
              <Image src="/home/family.jpg" alt="A family looking up at their new villa home at golden hour" fill sizes="(max-width:960px) 90vw, 520px" />
            </div>
            <figcaption>Representative image, for illustration only.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section cream" id="story-home">
        <div className="wrap split center">
          <figure className="about-photo left">
            <div className="ap-frame" aria-hidden="true" />
            <div className="ap-img">
              <Image src="/home/story.jpg" alt="An Evara villa at Dundigal, Hyderabad" fill sizes="(max-width:960px) 90vw, 520px" />
            </div>
            <figcaption>Artist’s impression of an Evara villa.</figcaption>
          </figure>
          <div>
            <p className="kicker dark">Your story</p>
            <h2>Every Story Finds a Home</h2>
            <span className="rule" />
            {homeStory.map((t, i) => (<p key={i} className="lead">{t}</p>))}
            <Link className="btn btn-outline-dark" href="/project/evara">Discover Evara</Link>
          </div>
        </div>
      </section>

      <section className="section" id="gallery-home">
        <div className="wrap">
          <div className="sec-head center">
            <p className="kicker dark">Gallery</p>
            <h2>A Glimpse of Kalpavruksha’s EVARA</h2>
            <span className="rule" />
          </div>
          <MosaicReveal>
            {mosaicPhotos().map((g) => (
              <figure key={g.src} className={`m-item ${g.cls}`} style={{ position: "relative", overflow: "hidden" }}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width:760px) 100vw, 50vw" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </MosaicReveal>
          <p className="mosaic-note">Artist’s impressions, for illustration only.</p>
          <div className="center-btn"><Link className="btn btn-outline-dark" href="/gallery">View full gallery</Link></div>
        </div>
      </section>

      <Testimonials />

      <section className="section" id="contact-home">
        <div className="wrap contact-grid">
          <div className="info-col">
            <p className="kicker dark">Contact us</p>
            <h2>Let’s talk about your new home</h2>
            <span className="rule" />
            <p className="lead">Call, WhatsApp or send us your details. Our team will get back to you within a few hours.</p>
            <div className="info-card"><small>Call / WhatsApp</small><strong>{company.phone}<br />{company.phone2}</strong></div>
            <div className="info-card"><small>Email</small><strong>{company.email}</strong></div>
            <div className="info-card"><small>Corporate office</small><strong>{company.corporateOffice}</strong><MapLink which="corporate" /></div>
            <div className="info-card"><small>Site office</small><strong>{company.siteOffice}</strong><MapLink which="site" /></div>
          </div>
          <div className="form-card">
            <p className="kicker dark">Enquiry</p>
            <h2>Send us a message</h2>
            <LeadForm kind="enquiry" />
          </div>
        </div>
        {project.mapEmbedUrl && (
          <div className="wrap" style={{ marginTop: 40 }}>
            <iframe className="map" title="Kalpavruksha Developers location" src={project.mapEmbedUrl} loading="lazy" />
          </div>
        )}
      </section>
    </>
  );
}
