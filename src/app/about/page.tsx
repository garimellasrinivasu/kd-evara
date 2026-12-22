import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import StatBand from "@/components/StatBand";
import RevealGroup from "@/components/RevealGroup";
import CtaBand from "@/components/CtaBand";
import { company, companyProfile } from "@/data/site";

export const metadata: Metadata = {
  title: "Company Profile",
  description: "Kalpavruksha Developers: premium villa communities in Hyderabad, led by civil engineer Nanubala Bala Prakash.",
};

export default function About() {
  return (
    <>
      <PageHero kicker="About us · Company profile" title="Built on experience, guided by integrity" sub={`${company.name} delivers thoughtfully designed residential and commercial spaces across Hyderabad, guided by a steadfast commitment to quality, transparency and timely delivery.`} />

      <StatBand stats={[
        { to: 28, suffix: "+", label: "Years of leadership experience" },
      ]} />


      <section className="section">
        <div className="wrap split center">
          <div>
            <p className="kicker dark">Who we are</p>
            <h2>From homes to communities</h2>
            <span className="rule" />
            {companyProfile.intro.map((p, i) => (<p key={i} className="lead">{p}</p>))}
            <p><Link href="/about/leadership" className="btn btn-outline-dark">Meet our leadership</Link></p>
          </div>
          <figure className="about-photo wide">
            <div className="ap-frame" aria-hidden="true" />
            <div className="ap-img">
              <Image src="/about/community.webp" alt="Families walking and playing in a landscaped villa community" fill sizes="(max-width:960px) 100vw, 640px" quality={95} unoptimized />
            </div>
            <figcaption>Illustrative image of community living.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">What sets us apart</p>
          <h2>How we build</h2>
          <span className="rule mid" />
          <RevealGroup className="grid4 left">
            {companyProfile.pillars.map((v, i) => (
              <div key={v.t} className="value-card ab-pillar">
                <div className="ab-pic"><Image src={v.img} alt="" fill sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 270px" quality={80} /></div>
                <div className="ab-pbody"><span className="v-num">{String(i + 1).padStart(2, "0")}</span><h3>{v.t}</h3><p>{v.d}</p></div>
              </div>
            ))}
          </RevealGroup>
          <p className="ab-illus">Illustrative images.</p>
          <p className="center-btn"><Link href="/project" className="ab-more">Explore our ongoing and completed projects →</Link></p>
        </div>
      </section>

      <section className="section ab-visit">
        <div className="wrap center-text">
          <p className="kicker dark">See it for yourself</p>
          <h2>Visit Evara and see the progress first-hand</h2>
          <span className="rule mid" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
