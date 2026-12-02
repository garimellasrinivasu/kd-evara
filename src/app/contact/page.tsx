import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Site Visit",
  description: "Call, WhatsApp or book a guided site visit.",
};

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact" title="Let’s talk about your plot" sub="Call, WhatsApp or send us your details – we’ll get back within a few hours." />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="info-col">
            <div className="info-card"><small>Call / WhatsApp</small><strong>{company.phone}<br />{company.phone2}</strong></div>
            <div className="info-card"><small>Email</small><strong>{company.email}</strong></div>
            <div className="info-card"><small>Corporate office</small><strong>{company.corporateOffice}</strong></div>
            <div className="info-card"><small>Site office</small><strong>{company.siteOffice}</strong></div>
          </div>
          <div className="forms-col">
            <div className="form-card">
              <p className="kicker dark">Site visit</p>
              <h2>Book a guided site visit</h2>
              <p className="card-sub dk">Pick a date – our team will call to confirm and can arrange pick-up from Hyderabad.</p>
              <LeadForm kind="visit" />
            </div>
            <div className="form-card">
              <p className="kicker dark">Enquiry</p>
              <h2>Ask us anything</h2>
              <LeadForm kind="enquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
