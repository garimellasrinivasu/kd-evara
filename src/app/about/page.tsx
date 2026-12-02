import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { company, companyMilestones, companyProfile, project } from "@/data/site";

export const metadata: Metadata = {
  title: "Company Profile",
  description: "Kalpavruksha Developers: premium villa communities in Hyderabad, led by civil engineer Nanubala Bala Prakash.",
};

export default function About() {
  return (
    <>
      <PageHero kicker="About us · Company profile" title="Experience you can build on" sub={`${company.name} creates well-planned homes and communities in Hyderabad, backed by 28+ years of leadership experience.`} />

      <section className="strip">
        <div className="wrap strip-row">
          <Image src="/logos/kd-logo.png" alt="Kalpavruksha Developers logo" width={760} height={733} className="strip-logo" />
          <div>
            <p className="strip-small">{company.tagline}</p>
            <p className="strip-name">{company.name}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Who we are</p>
            <h2>From homes to communities</h2>
            <span className="rule" />
            {companyProfile.intro.map((p, i) => (<p key={i} className="lead">{p}</p>))}
          </div>
          <div className="about-stats">
            <p className="ms-title">Company milestones</p>
            <div className="ms-grid">
              {companyMilestones.map((f) => (
                <div key={f.l} className="stat small"><span className="dash" /><strong>{f.v}</strong><small>{f.l}</small></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">What sets us apart</p>
          <h2>How we build</h2>
          <span className="rule mid" />
          <div className="grid4 left">
            {companyProfile.pillars.map((v) => (
              <div key={v.t} className="value-card"><h3>{v.t}</h3><p>{v.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker dark">Flagship project</p>
            <h2>{project.name}: {project.tagline}</h2>
            <span className="rule" />
            <p className="lead">{project.intro}</p>
            <p><Link href="/project/evara" className="btn btn-gold">Explore Evara</Link></p>
          </div>
          <div className="about-stats">
            <div className="ms-grid">
              <div className="stat small"><span className="dash" /><strong>{project.approval}</strong><small>{project.place}</small></div>
              <div className="stat small"><span className="dash" /><strong>111</strong><small>Luxury villas</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">Learn more</p>
          <h2>Leadership, mission and values</h2>
          <span className="rule mid" />
          <p className="lead"><Link href="/about/leadership" className="btn btn-gold">Meet our leadership</Link> &nbsp; <Link href="/about/mission-values" className="btn btn-gold">Mission and values</Link></p>
        </div>
      </section>
    </>
  );
}
