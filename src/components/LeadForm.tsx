"use client";
import { useState } from "react";
import { project } from "@/data/site";

type Kind = "hero" | "visit" | "enquiry" | "brochure";

const copy: Record<Kind, { button: string; done: string }> = {
  hero: { button: "Request Call Back", done: "Thank you. Our team will call you back shortly." },
  visit: { button: "Book Site Visit", done: "Thank you. We will call you to confirm your site visit." },
  enquiry: { button: "Send Enquiry", done: "Thank you. We will get back to you within a few hours." },
  brochure: { button: "Get Brochure", done: "Thank you. Your brochure is on its way." },
};

export default function LeadForm({ kind, dark = false }: { kind: Kind; dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const showSize = kind !== "brochure";

  if (sent) {
    return (
      <div className="thanks" role="status">
        <p>{copy[kind].done}</p>
        {kind === "brochure" && project.brochureUrl && (
          <a className="btn btn-gold" href={project.brochureUrl} download>Download now</a>
        )}
      </div>
    );
  }

  return (
    <form
      className={`lead-form${dark ? " dark" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true); // next step: save in the database and email the sales team
      }}
    >
      <div className="row">
        <label>Name *<input name="name" required placeholder="Your full name" autoComplete="name" /></label>
        <label>Mobile *<input name="mobile" type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile" autoComplete="tel-national" /></label>
      </div>
      <div className="row">
        <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
        <label>City<input name="city" placeholder="Hyderabad" autoComplete="address-level2" /></label>
      </div>
      {kind === "visit" && <label>Preferred visit date<input name="date" type="date" /></label>}
      {showSize && (
        <label>
          Villa plot size
          <select name="size" defaultValue="Any">
            {project.sizes.map((s) => (<option key={s}>{s}</option>))}
          </select>
        </label>
      )}
      {kind !== "brochure" && <label>Message<textarea name="message" placeholder="Any questions?" /></label>}
      <button className="btn btn-gold" type="submit">{copy[kind].button}</button>
      <p className="consent">By submitting, you agree to be contacted by {project.name} sales team by phone, WhatsApp or email about this project.</p>
    </form>
  );
}
