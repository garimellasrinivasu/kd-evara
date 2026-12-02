import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import QuoteCard from "@/components/QuoteCard";
import { md } from "@/data/site";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Nanubala Bala Prakash, Managing Director of Kalpavruksha Developers: profile, career and expertise.",
};

export default function Leadership() {
  return (
    <>
      <PageHero kicker="About us · Leadership" title="Led by experience" sub="A civil engineer and developer with 28+ years of experience in Hyderabad real estate." />

      <section className="dark-band">
        <div className="wrap lead-grid">
          <div className="portrait-card">
            <div className="portrait">
              <Image src={md.photo} alt={md.name} fill sizes="(max-width:960px) 80vw, 420px" priority />
            </div>
            <p className="portrait-name">{md.name}</p>
            <p className="portrait-role">{md.title}</p>
            <p className="portrait-sub">{md.sub}</p>
          </div>
          <div>
            <p className="kicker">Leadership</p>
            <h2>Managing Director’s profile</h2>
            {md.summary.map((p, i) => (<p key={i} className="md-text">{p}</p>))}
            <p className="md-text edu"><strong>Education:</strong> {md.education.degree}, {md.education.body}, {md.education.year}</p>
            <QuoteCard
              quote="For me, real estate is not just about building homes; it is about honouring the dreams, aspirations and trust of every family that chooses us."
              name={md.name}
              role={md.title}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker dark">Milestones</p>
          <h2>Bala Prakash’s milestones</h2>
          <span className="rule" />
          <div className="ms-grid four">
            {md.figures.map((f) => (
              <div key={f.l} className="stat small"><span className="dash" /><strong>{f.v}</strong><small>{f.l}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <p className="kicker dark">Career</p>
          <h2>Three decades of building</h2>
          <span className="rule" />
          <div className="timeline">
            {md.career.map((c) => (
              <div key={c.years} className="tl-row">
                <div className="tl-years">{c.years}</div>
                <div className="tl-body">
                  <h3>{c.role}</h3>
                  <p className="tl-org">{c.org}</p>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker dark">Expertise</p>
          <h2>Areas of technical and developer expertise</h2>
          <span className="rule" />
          <ul className="bullets two">
            {md.expertise.map((e) => (<li key={e}>{e}</li>))}
          </ul>
        </div>
      </section>
    </>
  );
}
