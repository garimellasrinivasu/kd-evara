import MapLink from "./MapLink";
import Link from "next/link";
import Brand from "./Brand";
import { company, nav, project } from "@/data/site";

export default function Footer() {
  const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
  return (
    <footer className="ft">
      <div className="ft-wrap ft-top">
        <Brand />
        <span className="ft-orn" aria-hidden="true"><i /><b /><i /></span>
      </div>

      <div className="ft-wrap ft-grid">
        <div className="ft-col">
          <h3>Visit Us</h3>
          <p><strong>Corporate office</strong>{company.corporateOffice}<MapLink which="corporate" /></p>
          <p><strong>Site office</strong>{company.siteOffice}<MapLink which="site" /></p>
        </div>
        <div className="ft-col">
          <h3>Contact</h3>
          <p><strong>Phone</strong><a href={tel(company.phone)}>{company.phone}</a><a href={tel(company.phone2)}>{company.phone2}</a></p>
          <p><strong>Email</strong><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
        <div className="ft-col">
          <h3>Explore</h3>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </div>
        <div className="ft-col">
          <h3>Quick Connect</h3>
          <Link href="/contact">Book a Site Visit</Link>
          <Link href="/brochure">Download Brochure</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </div>
      </div>

      <div className="ft-base">
        <div className="ft-wrap">
          <p className="ft-legal">
            {company.rera ? `${project.name} RERA registration: ${company.rera}. ` : "RERA registration details to be added. "}{project.name} is {project.approval}. The information on this website is for general information only and does not constitute an offer or contract. Layout, plot sizes, amenities and specifications are subject to approvals from the competent authorities. Please verify all details and documents before purchase.
          </p>
          <p className="ft-copy">© 2026 {company.legalName || company.name}. All rights reserved.</p>
        </div>
      </div>
      <div className="ft-mark" aria-hidden="true">KALPAVRUKSHA</div>
    </footer>
  );
}
