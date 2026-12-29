import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import PortraitCard from "@/components/PortraitCard";
import MilestoneGrid from "@/components/MilestoneGrid";
import RevealGroup from "@/components/RevealGroup";
import CtaBand from "@/components/CtaBand";
import { blessings, coreValues, md, missionVision } from "@/data/site";

export const metadata: Metadata = {
  title: "Leadership and Vision",
  description: "Nanubala Bala Prakash, Managing Director of Kalpavruksha Developers, and the vision, mission and values that guide the company.",
};

export default function Leadership() {
  return (
    <>
      <PageHero kicker="About us · Leadership and vision" title="The people behind Kalpavruksha" />

      <section className="section cream fv" aria-label={blessings.kicker}>
        <div className="wrap">
          <div className="fv-box bless">
            <p className="kicker dark">{blessings.kicker}</p>
            <span className="fv-line" aria-hidden="true" />
            {blessings.lines.map((t) => (<p key={t} className="bless-line">{t}</p>))}
          </div>
        </div>
      </section>

      <section className="section dark-band md-light">
        <div className="wrap lead-grid">
          <PortraitCard>
            <div className="portrait">
              <Image src={md.photo} alt={md.name} fill sizes="(max-width:960px) 80vw, 420px" priority />
            </div>
            <p className="portrait-name">{md.name}</p>
            <p className="portrait-role">{md.title}</p>
            <span className="pc-line" aria-hidden="true" />
          </PortraitCard>
          <div>
            <p className="kicker">Leadership</p>
            <h2>Managing Director’s profile</h2>
            {md.summary.map((p, i) => (<p key={i} className="md-text">{p}</p>))}
          </div>
        </div>
        <div className="wrap md-ms">
          <MilestoneGrid figures={md.figures} />
        </div>
      </section>

      <section className="section cream" id="vision">
        <div className="wrap mv-grid">
          <div className="mv-card">
            <p className="kicker dark">Our mission</p>
            <h2>Delivering trust</h2>
            <span className="rule" />
            <p className="lead">{missionVision.mission}</p>
          </div>
          <div className="mv-card dark">
            <p className="kicker">Our vision</p>
            <h2>Communities beyond housing</h2>
            <span className="rule" />
            <p className="lead">{missionVision.vision}</p>
          </div>
        </div>
      </section>

      <section className="section fv">
        <div className="wrap">
          <RevealGroup className="fv-box">
            <p className="kicker dark">Founder’s vision</p>
            <span className="fv-mark" aria-hidden="true">“</span>
            <blockquote>For me, real estate is not just about building homes; it is about honouring the dreams, aspirations and trust of every family that chooses us.</blockquote>
            <span className="fv-line" aria-hidden="true" />
            <div className="fv-sign">
              <div><strong>{md.name}</strong><small>{md.title}</small></div>
            </div>
          </RevealGroup>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">What we believe</p>
          <h2>Our core values</h2>
          <span className="rule mid" />
          <RevealGroup className="grid3 left cv-grid">
            {coreValues.map((v, i) => (
              <div key={v.t} className="value-card ab-pillar">
                <div className="ab-pic"><Image src={v.img} alt="" fill sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 360px" quality={80} /></div>
                <div className="ab-pbody"><span className="v-num">{String(i + 1).padStart(2, "0")}</span><h3>{v.t}</h3><p>{v.d}</p></div>
              </div>
            ))}
          </RevealGroup>
          <p className="ab-illus">Illustrative images.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker dark">Expertise</p>
          <h2>Areas of expertise</h2>
          <span className="rule" />
          <ul className="ex-list">
            {md.expertise.map((e) => (
              <li key={e}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
