import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import HeroVideo from "@/components/HeroVideo";
import Testimonials from "@/components/Testimonials";
import { company, project, heroVideos, homeAbout, homeStory } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVideo sources={heroVideos} />
        <div className="hero-shade" />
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
            <h2>A Glimpse of Evara</h2>
            <span className="rule" />
          </div>
          <div className="mosaic">
            {[
              { src: "/evara/villa-row-front.jpg", alt: "Row of Evara villas, front view", cap: "Villa row", cls: "m-a" },
              { src: "/evara/entrance.jpg", alt: "Evara entrance", cap: "Entrance", cls: "m-b" },
              { src: "/evara/clubhouse.jpg", alt: "Evara clubhouse", cap: "Clubhouse", cls: "m-c" },
              { src: "/evara/villa-single-b.jpg", alt: "An Evara villa", cap: "Villa", cls: "m-d" },
              { src: "/evara/villa-row-angle.jpg", alt: "Evara villas, angled view", cap: "Streetscape", cls: "m-e" },
            ].map((g) => (
              <figure key={g.src} className={`m-item ${g.cls}`} style={{ position: "relative", overflow: "hidden" }}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width:760px) 100vw, 50vw" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </div>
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
            <div className="info-card"><small>Corporate office</small><strong>{company.corporateOffice}</strong></div>
            <div className="info-card"><small>Site office</small><strong>{company.siteOffice}</strong></div>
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
