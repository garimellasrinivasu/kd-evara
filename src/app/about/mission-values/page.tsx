import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { commitments, coreValues, missionVision } from "@/data/site";

export const metadata: Metadata = {
  title: "Mission and Values",
  description: "The mission, vision and values that guide Kalpavruksha Developers.",
};

export default function MissionValues() {
  return (
    <>
      <PageHero kicker="About us · Mission and values" title="What guides us" sub="Trust, quality and timely delivery in everything we build." />

      <section className="section">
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

      <section className="section cream">
        <div className="wrap center-text">
          <p className="kicker dark">What we believe</p>
          <h2>Our core values</h2>
          <span className="rule mid" />
          <div className="grid3 left">
            {coreValues.map((v, i) => (
              <div key={v.t} className="value-card"><span className="v-num">{String(i + 1).padStart(2, "0")}</span><h3>{v.t}</h3><p>{v.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap center-text">
          <p className="kicker dark">Our promise</p>
          <h2>Our commitments to you</h2>
          <span className="rule mid" />
          <div className="grid4 left">
            {commitments.map((v) => (
              <div key={v.t} className="value-card"><h3>{v.t}</h3><p>{v.d}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
