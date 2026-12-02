import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { brochure } from "@/data/site";

export const metadata: Metadata = {
  title: "Download Brochure",
  description: "Download the project brochure and investment guide.",
};

export default function Brochure() {
  return (
    <>
      <PageHero kicker="Brochure" title={brochure.title} sub={brochure.pages} />
      <section className="section">
        <div className="wrap split center">
          <ul className="bullets">
            {brochure.points.map((p) => (<li key={p}>{p}</li>))}
          </ul>
          <div className="form-card">
            <h2>Enter your details to download</h2>
            <LeadForm kind="brochure" />
          </div>
        </div>
      </section>
    </>
  );
}
