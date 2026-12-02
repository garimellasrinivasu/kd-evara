import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { company, project } from "@/data/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Legal disclaimer for this website.",
};

export default function Disclaimer() {
  return (
    <>
      <PageHero kicker="Legal" title="Disclaimer" />
      <section className="section">
        <div className="wrap prose">
          <p>This website is intended to provide general information about the project “{project.name}” developed by {company.legalName || company.name}. It does not constitute an offer, invitation to offer, or a contract of any kind.</p>
          <p>The project is {project.approval}. {company.rera ? `The project is registered with the Telangana Real Estate Regulatory Authority (TG RERA) under ${company.rera}.` : "RERA registration details will be published here once available."} Bookings and sales will be undertaken only in accordance with the RERA Act and Rules.</p>
          <p>Plot sizes, layout, amenities and specifications are indicative and subject to change as per approvals of the competent authorities. Elevations, images and maps are artistic or schematic representations and not to scale.</p>
          <p>Purchasers are advised to verify all details, approvals and documents independently and to rely only on the registered agreement for sale.</p>
        </div>
      </section>
    </>
  );
}
