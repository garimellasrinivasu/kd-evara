import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { completedProjects, upcomingProjects } from "@/data/projects";
import { project } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Completed, ongoing and upcoming projects by Kalpavruksha Developers.",
};

export default function Projects() {
  return (
    <>
      <PageHero kicker="Our projects" title="Find your place" sub="Browse our completed, ongoing and upcoming projects." />

      <section className="chips-bar">
        <div className="wrap chips">
          <a href="#completed">Completed</a>
          <a href="#ongoing">Ongoing</a>
          <a href="#upcoming">Upcoming</a>
        </div>
      </section>

      <section id="completed" className="section">
        <div className="wrap">
          <p className="kicker dark">Completed</p>
          <h2>Delivered and lived in</h2>
          <span className="rule" />
          <div className="grid3">
            {completedProjects.map((c) => (
              <Link key={c.slug} href={`/project/${c.slug}`} className="proj pcard">
                <div className="imgbox"><Image src={c.hero} alt={c.name} fill sizes="(max-width:960px) 100vw, 360px" /></div>
                <div className="proj-body">
                  <div className="proj-top"><span className="tag">Completed</span><span className="goldtxt">{c.location}</span></div>
                  <strong>{c.name}</strong>
                  <small>{c.type}</small>
                  <span className="more">View project</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="ongoing" className="section cream">
        <div className="wrap">
          <p className="kicker dark">Ongoing</p>
          <h2>Being built now</h2>
          <span className="rule" />
          <div className="grid3">
            <Link href="/project/evara" className="proj pcard">
              <div className="imgbox"><Image src={project.hero} alt="Evara entrance" fill sizes="(max-width:960px) 100vw, 360px" /></div>
              <div className="proj-body">
                <div className="proj-top"><span className="tag">Ongoing</span><span className="goldtxt">{project.place}</span></div>
                <strong>{project.name}</strong>
                <small>{project.kind}</small>
                <span className="more">View project</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="upcoming" className="section">
        <div className="wrap">
          <p className="kicker dark">Upcoming</p>
          <h2>Coming soon</h2>
          <span className="rule" />
          <div className="grid3">
            {upcomingProjects.map((u) => (
              <div key={u.name} className="proj dashed">
                <div className="ph">Artist impression to be added</div>
                <div className="proj-body">
                  <div className="proj-top"><span className="tag">Coming soon</span><span className="goldtxt">{u.location}</span></div>
                  <strong>{u.name}</strong>
                  <small>{u.type}</small>
                  <Link className="more" href="/contact">Register interest</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
