import MapLink from "@/components/MapLink";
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
            <div className="info-card"><small>Corporate office</small><strong>{company.corporateOffice}</strong><MapLink which="corporate" /></div>
            <div className="info-card"><small>Site office</small><strong>{company.siteOffice}</strong><MapLink which="site" /></div>
          </div>
          <div className="forms-col">
            <div className="form-card">
              <p className="kicker dark">Get in touch</p>
              <h2>Book a site visit or send an enquiry</h2>
              <LeadForm kind="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
