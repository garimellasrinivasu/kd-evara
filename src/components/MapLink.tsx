import { company } from "@/data/site";

// Small "View on map" link that opens the location in Google Maps in a new tab.
export default function MapLink({ which }: { which: "corporate" | "site" }) {
  const href = which === "site" ? company.siteMapUrl : company.corporateMapUrl;
  const label = which === "site" ? "Evara site" : "corporate office";
  return (
    <a className="maplink" href={href} target="_blank" rel="noopener noreferrer" aria-label={`View the ${label} on Google Maps (opens in a new tab)`}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
      <span>View on map</span>
      <i aria-hidden="true">↗</i>
    </a>
  );
}
