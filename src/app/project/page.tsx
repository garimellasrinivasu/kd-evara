import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProjectTabs from "@/components/ProjectTabs";
import RevealGroup from "@/components/RevealGroup";
import CtaBand from "@/components/CtaBand";
import { completedProjects, upcomingProjects, otherOngoing } from "@/data/projects";
import { project } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Completed, ongoing and upcoming projects by Kalpavruksha Developers.",
};

export default function Projects() {
  return (
    <>
      <PageHero kicker="Our projects" title="A Legacy in the Making" sub="Residences conceived with care, built with integrity, and made to be lived in for generations." />

      <section className="chips-bar">
        <div className="wrap chips">
          <ProjectTabs tabs={[
            { id: "ongoing", label: "Ongoing", count: 1 },
            { id: "upcoming", label: "Upcoming", count: upcomingProjects.length },
            { id: "completed", label: "Completed", count: completedProjects.length },
          ]} />
        </div>
      </section>

      <section id="ongoing" className="section">
        <div className="wrap">
          <p className="kicker dark">Ongoing</p>
          <h2>Taking shape today</h2>
          <span className="rule" />
          <RevealGroup className="pf-wrap">
            <article className="pf">
              <Link href="/project/evara" className="pf-img" style={{ position: "relative", overflow: "hidden" }} aria-label="View Evara">
                <Image src={project.hero} alt="Evara villas" fill sizes="(max-width:900px) 100vw, 640px" priority />
                <span className="pf-badge">Ongoing</span>
              </Link>
              <div className="pf-body">
                <p className="pf-place">{project.place}</p>
                <h3>Kalpavruksha’s EVARA</h3>
                <p className="pf-tag">Distinguished villa residences for refined living</p>
                <p className="pf-intro">A villa community of thoughtfully designed residences, where contemporary architecture, generous living spaces and refined finishes come together to create homes of lasting distinction.</p>
                <ul className="pf-facts">
                  <li><b>111</b><span>Villas</span></li>
                  <li><b>6.35</b><span>Acres</span></li>
                  <li><b>HMDA</b><span>Approved</span></li>
                </ul>                <div className="btns">
                  <Link className="btn btn-gold" href="/project/evara">View project</Link>
                  <Link className="btn btn-outline-dark" href="/contact">Book a site visit</Link>
                </div>
              </div>
            </article>
            {otherOngoing.map((o) => (
              <article key={o.slug} className="pf pf-soon">
                <Link href={`/project/${o.slug}`} className="pf-img" style={{ position: "relative", overflow: "hidden" }} aria-label={`View ${o.name}`}>
                  <Image src={o.hero} alt={`${o.name} villas`} fill sizes="(max-width:900px) 100vw, 640px" />
                  <span className="pf-badge">Ongoing</span>
                </Link>
                <div className="pf-body">
                  <p className="pf-place">{o.place}</p>
                  <h3>{o.name}</h3>
                  <p className="pf-tag">{o.tag}</p>
                  <p className="pf-intro">{o.intro}</p>
                  <div className="btns">
                    <Link className="btn btn-gold" href={`/project/${o.slug}`}>View project</Link>
                    <Link className="btn btn-outline-dark" href="/contact">Enquire now</Link>
                  </div>
                </div>
              </article>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="upcoming" className="section cream">
        <div className="wrap">
          <p className="kicker dark">Upcoming</p>
          <h2>Coming soon</h2>
          <span className="rule" />
          <RevealGroup className="pu-wrap">
            {upcomingProjects.map((u) => (
              <div key={u.name} className="pu">
                <div className="pu-mark" aria-hidden="true"><span /></div>
                <div className="pu-body">
                  <p className="pu-kicker">Next launch · {u.location}</p>
                  <h3>A new Kalpavruksha community is taking shape</h3>
                  <p>We will announce the location and details here first. Register your interest and our team will reach out before the launch.</p>
                </div>
                <Link className="btn btn-gold" href="/contact">Register interest</Link>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="completed" className="section">
        <div className="wrap">
          <p className="kicker dark">Completed</p>
          <h2>Delivered and lived in</h2>
          <span className="rule" />
          <RevealGroup className="grid3 rg-cards">
            {completedProjects.map((c) => (
              <Link key={c.slug} href={`/project/${c.slug}`} className="proj pcard">
                <div className={c.hero ? "imgbox" : "imgbox ph-box"}>{c.hero ? <Image src={c.hero} alt={c.name} fill sizes="(max-width:960px) 100vw, 360px" /> : <span className="ph-note">Photos coming soon</span>}</div>
                <div className="proj-body">
                  <div className="proj-top"><span className="tag">Completed</span><span className="goldtxt">{c.location}</span></div>
                  <strong>{c.name}</strong>
                  <small>{c.type}</small>
                  <span className="more">View project</span>
                </div>
              </Link>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
