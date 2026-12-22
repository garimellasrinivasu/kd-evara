import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import { completedProjects, otherOngoing } from "@/data/projects";
import { company } from "@/data/site";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...completedProjects.map((p) => ({ slug: p.slug })), ...otherOngoing.filter((p) => p.slug !== "praneeth-pranav-arcadia-premium").map((p) => ({ slug: p.slug }))]; // Arcadia Premium has its own page
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = completedProjects.find((x) => x.slug === slug);
  if (p) return { title: `${p.name} | ${p.type}`, description: p.summary };
  const o = otherOngoing.find((x) => x.slug === slug);
  return o ? { title: o.name, description: `${o.name}, ${o.tag}, ${o.place}. Details will be shared shortly.` } : {};
}

function youtubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);

function Hero({ kicker, title, sub, text, image, brochureUrl }: { kicker: string; title: string; sub: string; text: string; image?: string; brochureUrl?: string }) {
  return (
    <section className="ev-hero pj-hero">
      {image && (
        <div className="ev-bg" aria-hidden="true">
          <Image src={image} alt="" fill sizes="1280px" quality={95} priority unoptimized />
        </div>
      )}
      <div className="ev-shade" aria-hidden="true" />
      <div className="wrap ev-hero-grid">
        <div>
          <p className="kicker kicker-cream">{kicker}</p>
          <h1 className="pj-h1">{title}</h1>
          <p className="pj-sub">{sub}</p>
          <p className="ev-copy">{text}</p>
          <div className="btns">
            <a className="btn btn-cream" href="#enquire">Book a site visit</a>
            {brochureUrl ? (
              <a className="btn btn-ghost" href={brochureUrl} download>Download brochure</a>
            ) : (
              <Link className="btn btn-ghost" href="/project">All projects</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Enquire({ name }: { name: string }) {
  return (
    <section id="enquire" className="section">
      <div className="wrap split">
        <div>
          <p className="kicker dark">Enquire</p>
          <h2>Book a site visit</h2>
          <span className="rule" />
          <p className="lead">Interested in {name}? Share your details and we will call you back.</p>
        </div>
        <div className="form-card"><LeadForm kind="visit" /></div>
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = completedProjects.find((x) => x.slug === slug);

  if (!p) {
    const o = otherOngoing.find((x) => x.slug === slug);
    if (!o) notFound();
    return (
      <div className="evara-page">
        <Hero kicker="Ongoing project" title={o.name} sub={`${o.tag} · ${o.place}`} text="Project details and photographs will be shared here shortly. Register your interest and our team will keep you informed." image={o.hero || undefined} />
        <section className="section">
          <div className="wrap split">
            <div>
              <p className="kicker dark">Project snapshot</p>
              <h2>At a glance</h2>
              <span className="rule" />
              <p className="lead">Full details of {o.name} will be added soon.</p>
              <div className="glance-cta">
                <a className="btn btn-gold" href="#enquire">Book a site visit</a>
                <a className="btn btn-outline" href={`tel:${company.phone.replace(/\s/g, "")}`}>Call {company.phone}</a>
              </div>
              <p className="glance-alt">Or call <a href={`tel:${company.phone2.replace(/\s/g, "")}`}>{company.phone2}</a></p>
            </div>
            <table className="facts">
              <tbody>
                <tr><th scope="row">Project</th><td>{o.name}</td></tr>
                <tr><th scope="row">Type</th><td>{o.tag}</td></tr>
                <tr><th scope="row">Location</th><td>{o.place}</td></tr>
                <tr><th scope="row">Status</th><td>Ongoing</td></tr>
                <tr><th scope="row">Developer</th><td>Kalpavruksha Developers</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <Enquire name={o.name} />
      </div>
    );
  }

  const videos = p.videos ?? [];
  let n = 0;
  const tone = () => (n++ % 2 === 0 ? "section" : "section cream");

  return (
    <div className="evara-page">
      <Hero kicker="Completed project" title={p.name} sub={`${p.type} · ${p.location}`} text={p.summary} image={p.hero || undefined} brochureUrl={p.brochureUrl} />

      <section className={tone()}>
        <div className="wrap split">
          <div>
            <p className="kicker dark">Project snapshot</p>
            <h2>At a glance</h2>
            <span className="rule" />
            <p className="lead">{p.status}</p>
            <div className="glance-cta">
              <a className="btn btn-gold" href="#enquire">Book a site visit</a>
              <a className="btn btn-outline" href={`tel:${company.phone.replace(/\s/g, "")}`}>Call {company.phone}</a>
            </div>
            <p className="glance-alt">Or call <a href={`tel:${company.phone2.replace(/\s/g, "")}`}>{company.phone2}</a></p>
          </div>
          <table className="facts">
            <tbody>
              {p.facts.map(([k, v]) => (<tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={tone()}>
        <div className="wrap split center">
          <div>
            <p className="kicker dark">About the project</p>
            <h2>{p.name}</h2>
            <span className="rule" />
            {p.description.map((d, i) => (<p key={i} className="lead">{d}</p>))}
          </div>
          <div className={p.hero ? "imgbox big" : "imgbox big ph-box"}>
            {p.hero ? <Image src={p.hero} alt={p.name} fill sizes="(max-width:960px) 100vw, 560px" /> : <span className="ph-note">Photos coming soon</span>}
          </div>
        </div>
        {p.intro && p.intro.length > 0 && (
          <div className="wrap two-img">
            {p.intro.map((i) => (
              <div key={i.src} className="imgbox"><Image src={i.src} alt={i.alt} fill sizes="(max-width:960px) 100vw, 560px" /></div>
            ))}
          </div>
        )}
      </section>

      {p.highlights && p.highlights.length > 0 && (
        <section className="wrap stats hl">
          {p.highlights.map((h) => (
            <div key={h.t} className="stat"><strong>{h.t}</strong>{h.d && <small>{h.d}</small>}</div>
          ))}
        </section>
      )}

      {p.planSets?.map((set) => (
        <section key={set.title} className={tone()}>
          <div className="wrap">
            <p className="kicker dark">Floor plans</p>
            <h2>{set.title}</h2>
            <span className="rule" />
            {set.note && <p className="caption">{set.note}</p>}
            <div className="plans">
              {set.plans.map((f) => (
                <figure key={f.src} className="plan">
                  <a href={f.src} target="_blank" rel="noopener noreferrer" className="imgbox contain">
                    <Image src={f.src} alt={`${f.title} floor plan`} fill sizes="(max-width:960px) 100vw, 560px" />
                  </a>
                  <figcaption>
                    <strong>{f.title}{f.size ? ` · ${f.size}` : ""}</strong>
                    <small>{f.note}</small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      {p.amenities && p.amenities.length > 0 && (
        <section className={tone()}>
          <div className="wrap center-text">
            <p className="kicker dark">Amenities</p>
            <h2>Comfort, convenience and quality of life</h2>
            <span className="rule mid" />
            <div className="grid3 left">
              {p.amenities.map((a) => (
                <article key={a.title} className="proj">
                  <div className="imgbox"><Image src={a.src} alt={a.title} fill sizes="(max-width:960px) 100vw, 360px" /></div>
                  <div className="proj-body">
                    <strong>{a.title}</strong>
                    <ul className="bullets small">{a.items.map((it) => (<li key={it}>{it}</li>))}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.phases && p.phases.length > 0 && (
        <section className={tone()}>
          <div className="wrap center-text">
            <p className="kicker dark">Construction</p>
            <h2>Built in phases</h2>
            <span className="rule mid" />
            <div className="grid3 left">
              {p.phases.map((ph) => (
                <article key={ph.title} className="proj">
                  <div className="imgbox"><Image src={ph.src} alt={ph.title} fill sizes="(max-width:960px) 100vw, 360px" /></div>
                  <div className="proj-body"><strong>{ph.title}</strong><small>{ph.text}</small></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className={tone()}>
          <div className="wrap">
            <p className="kicker dark">Gallery</p>
            <h2>A glimpse of the development</h2>
            <span className="rule" />
            <div className="gal">
              {p.gallery.map((g) => (
                <a key={g.src} href={g.src} target="_blank" rel="noopener noreferrer" className="imgbox">
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width:960px) 50vw, 360px" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section className={tone()}>
          <div className="wrap">
            <p className="kicker dark">Videos</p>
            <h2>Watch the project</h2>
            <span className="rule" />
            <div className="vids">
              {videos.map((v) => {
                const embed = youtubeEmbed(v.url);
                return (
                  <figure key={v.url} className="vid">
                    {embed ? (
                      <iframe src={embed} title={v.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
                    ) : (
                      <video src={v.url} controls preload="metadata" />
                    )}
                    <figcaption>{v.title}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {((p.locationAdvantages && p.locationAdvantages.length > 0) || p.mapEmbedUrl) && (
        <section className={tone()}>
          <div className="wrap split">
            <div>
              <p className="kicker dark">Location</p>
              <h2>{p.locationAdvantages && p.locationAdvantages.length > 0 ? "Location advantages" : p.location}</h2>
              <span className="rule" />
              {p.locationAdvantages && p.locationAdvantages.length > 0 && (
                <ul className="ex-list one">{p.locationAdvantages.map((l) => (<li key={l}><Tick /><span>{l}</span></li>))}</ul>
              )}
            </div>
            {p.mapEmbedUrl && <iframe className="map" title={`${p.name} location`} src={p.mapEmbedUrl} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
          </div>
        </section>
      )}

      {p.specifications && p.specifications.length > 0 && (
        <section className={tone()}>
          <div className="wrap">
            <p className="kicker dark">Specifications</p>
            <h2>Built to last</h2>
            <span className="rule" />
            <div className="grid4 left specs">
              {p.specifications.map((s) => (
                <div key={s.t} className="spec-card"><strong>{s.t}</strong><small>{s.d}</small></div>
              ))}
            </div>
            <p className="caption">Specifications are as provided for the project and subject to the final registered agreement. Developer: {p.developer}.</p>
          </div>
        </section>
      )}

      <Enquire name={p.name} />
    </div>
  );
}
