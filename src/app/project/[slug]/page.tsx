import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { completedProjects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return completedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = completedProjects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | ${p.type}`, description: p.summary } : {};
}

function youtubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export default async function CompletedProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = completedProjects.find((x) => x.slug === slug);
  if (!p) notFound();
  const videos = p.videos ?? [];

  return (
    <>
      <PageHero kicker="Completed project" title={p.name} sub={`${p.type} · ${p.location}`} />

      <section className="section">
        <div className="wrap split center">
          <div>
            <p className="kicker dark">About the project</p>
            <h2>{p.status}</h2>
            <span className="rule" />
            {p.description.map((d, i) => (<p key={i} className="lead">{d}</p>))}
            <div className="btns">
              {p.brochureUrl && <a className="btn btn-gold" href={p.brochureUrl} download>Download brochure</a>}
              <Link className="btn btn-outline" href="/">← Back to home</Link>
            </div>
          </div>
          <div className="imgbox big">
            <Image src={p.hero} alt={p.name} fill sizes="(max-width:960px) 100vw, 560px" priority />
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

      <section className="section cream">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Project snapshot</p>
            <h2>At a glance</h2>
            <span className="rule" />
          </div>
          <table className="facts">
            <tbody>
              {p.facts.map(([k, v]) => (<tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>))}
            </tbody>
          </table>
        </div>
      </section>

      {p.planSets?.map((set) => (
        <section key={set.title} className="section">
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
        <section className="section cream">
          <div className="wrap">
            <p className="kicker dark">Amenities</p>
            <h2>Comfort, convenience and quality of life</h2>
            <span className="rule" />
            <div className="grid3">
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
        <section className="section">
          <div className="wrap">
            <p className="kicker dark">Construction</p>
            <h2>Built in phases</h2>
            <span className="rule" />
            <div className="grid3">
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

      <section className="section cream">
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

      {videos.length > 0 && (
        <section className="section">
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
        <section className="section">
          <div className="wrap split">
            <div>
              <p className="kicker dark">Location</p>
              <h2>{p.locationAdvantages && p.locationAdvantages.length > 0 ? "Location advantages" : "Find the project"}</h2>
              <span className="rule" />
              {p.locationAdvantages && p.locationAdvantages.length > 0 && (
                <ul className="bullets">{p.locationAdvantages.map((l) => (<li key={l}>{l}</li>))}</ul>
              )}
            </div>
            {p.mapEmbedUrl && <iframe className="map" title={`${p.name} location`} src={p.mapEmbedUrl} loading="lazy" />}
          </div>
        </section>
      )}

      {p.specifications && p.specifications.length > 0 && (
        <section className="section cream">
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
    </>
  );
}
