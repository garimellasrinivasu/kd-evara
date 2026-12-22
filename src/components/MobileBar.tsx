import Link from "next/link";
import { company } from "@/data/site";

// Slim action bar shown on phones only: Call, WhatsApp, Book a site visit.
export default function MobileBar() {
  const tel = `tel:${company.phone.replace(/\s/g, "")}`;
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello, I would like to know more about your project.")}`;
  return (
    <nav className="mbar" aria-label="Quick actions">
      <a href={tel} className="mb-call">Call</a>
      <a href={wa} target="_blank" rel="noopener noreferrer" className="mb-wa">WhatsApp</a>
      <Link href="/project/evara#enquire" className="mb-visit">Book a site visit</Link>
    </nav>
  );
}
