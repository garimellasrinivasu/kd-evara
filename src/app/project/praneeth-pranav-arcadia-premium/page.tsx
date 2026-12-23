import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ArcadiaPage from "@/components/arcadia/ArcadiaPage";
import { arcadiaHtml } from "@/components/arcadia/content";
import { company } from "@/data/site";
import "@/components/arcadia/arcadia-premium.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

const description = "Praneeth Pranav Arcadia Premium: luxury triplex villas in Dundigal, Hyderabad, on plots from 180 to 300 sq. yds. with villa plans from 2,400 to 4,000 sq. ft.";

export const metadata: Metadata = {
  title: "Praneeth Pranav Arcadia Premium",
  description,
  openGraph: {
    title: "Praneeth Pranav Arcadia Premium",
    description,
    images: [{ url: "/arcadia-premium/images/villa-east-original.webp", width: 2600, height: 2132, alt: "Arcadia Premium east-facing luxury villas" }],
  },
};

export default function ArcadiaPremium() {
  return <ArcadiaPage chat name="Praneeth Pranav Arcadia Premium" html={arcadiaHtml} whatsapp={company.whatsapp} className={jakarta.variable} />;
}
