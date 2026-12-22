"use client";
import { useState } from "react";
import { company, project } from "@/data/site";
import { otherOngoing } from "@/data/projects";

type Kind = "hero" | "visit" | "enquiry" | "brochure" | "contact";

const label: Record<Kind, string> = {
  hero: "Call-back request",
  visit: "Site visit request",
  enquiry: "Enquiry",
  contact: "Site visit / enquiry",
  brochure: "Brochure request",
};

const copy: Record<Kind, { button: string; done: string }> = {
  hero: { button: "Request Call Back", done: "Thank you. Our team will call you back shortly." },
  visit: { button: "Book Site Visit", done: "Thank you. We will call you to confirm your site visit." },
  enquiry: { button: "Send Enquiry", done: "Thank you. We will get back to you within a few hours." },
  contact: { button: "Submit", done: "Thank you. Our team will call you shortly to confirm your visit or answer your questions." },
  brochure: { button: "Get Brochure", done: "Thank you. Your brochure is on its way." },
};

export default function LeadForm({ kind, dark = false }: { kind: Kind; dark?: boolean }) {
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  const evaraName = "Kalpavruksha’s EVARA";
  const [interest, setInterest] = useState("");
  const showSize = kind !== "brochure";

  if (sent) {
    return (
      <div className="thanks" role="status">
        <p>{copy[kind].done}</p>
        <p className="thanks-sub">WhatsApp should have opened with your details. Please tap Send to reach our team.</p>
        <p className="thanks-links">
          <a className="btn btn-gold" href={sent.wa} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>{" "}
          <a className="btn btn-outline-dark" href={sent.mail}>Send by email instead</a>
        </p>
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
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "").trim();
        const rows: [string, string][] = [
          ["Name", v("name")], ["Mobile", v("mobile")], ["Email", v("email")], ["City", v("city")],
          ["Project", v("project") || project.name], ["Preferred visit date", v("date")],
          ["Villa plot size", v("size") === "Any" ? "" : v("size")], ["Message", v("message")],
        ];
        const lines = rows.filter(([, val]) => val).map(([k, val]) => `${k}: ${val}`);
        const text = `Hello, I would like to get in touch with Kalpavruksha Developers.\n${label[kind]}\n\n${lines.join("\n")}`;
        const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
        const mail = `mailto:${company.email}?subject=${encodeURIComponent(`${label[kind]} from ${v("name")}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
        setSent({ wa, mail });
        try { window.open(wa, "_blank", "noopener,noreferrer"); } catch { /* the thank-you screen has a button to open it again */ }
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
      {kind === "contact" && (
        <label>
          Project of interest
          <select name="project" value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option value="">Select a project</option>
            <option>{evaraName}</option>
            {otherOngoing.map((o) => (<option key={o.slug}>{o.name}</option>))}
            <option>Not sure yet</option>
          </select>
        </label>
      )}
      {kind === "visit" && <label>Preferred visit date<input name="date" type="date" /></label>}
      {kind === "contact" && <label>Preferred visit date (optional)<input name="date" type="date" /></label>}
      {showSize && (
        <label>
          Villa plot size
          <select name="size" defaultValue="Any">
            {project.sizes.map((s) => (<option key={s}>{s}</option>))}
          </select>
        </label>
      )}
      {kind !== "brochure" && <label>Message<textarea name="message" placeholder={kind === "contact" ? "Tell us how we can help" : "Any questions?"} /></label>}
      <button className="btn btn-gold" type="submit">{copy[kind].button}</button>
      <p className="consent">By submitting, you agree to be contacted by {project.name} sales team by phone, WhatsApp or email about this project.</p>
    </form>
  );
}
