"use client";
import Link from "next/link";
import { useRef } from "react";
import RevealGroup from "./RevealGroup";
import { company } from "@/data/site";

const Phone = () => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>);
const Chat = () => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.7-5.2A8.5 8.5 0 1 1 21 12z" /></svg>);
const Pin = () => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);

// Closing band of the Projects page: a soft glow follows the pointer and each action is a lift-on-hover tile.
export default function CtaBand() {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const tel = company.phone2.replace(/\s/g, "");
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello, I would like to know more about your projects.")}`;

  return (
    <section className="pj-cta" ref={ref} onMouseMove={move}>
      <span className="pj-glow" aria-hidden="true" />
      <RevealGroup className="wrap pj-cta-in">
        <div className="pj-cta-head">
          <p className="pj-kicker">Let us talk</p>
          <h2>Planning your next home?</h2>
          <p>Speak to our team about Evara, visit the site, or ask about upcoming launches.</p>
        </div>
        <div className="pj-tiles">
          <a className="pj-tile" href={`tel:${tel}`}>
            <span className="pj-ico"><Phone /></span>
            <strong>Call us</strong>
            <small>{company.phone2}</small>
            <span className="pj-arrow" aria-hidden="true">→</span>
          </a>
          <a className="pj-tile" href={wa} target="_blank" rel="noopener noreferrer">
            <span className="pj-ico"><Chat /></span>
            <strong>WhatsApp</strong>
            <small>Chat with our team</small>
            <span className="pj-arrow" aria-hidden="true">→</span>
          </a>
          <Link className="pj-tile pj-tile-gold" href="/contact">
            <span className="pj-ico"><Pin /></span>
            <strong>Book a site visit</strong>
            <small>See Evara in person</small>
            <span className="pj-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </RevealGroup>
    </section>
  );
}
