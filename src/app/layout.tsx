import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Manrope, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBar from "@/components/MobileBar";
import SiteFx from "@/components/SiteFx";
import BackBar from "@/components/BackBar";
import SamePageLinks from "@/components/SamePageLinks";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });
const brand = Cinzel({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-brand" });
const num = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-num" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kalpavrukshadevelopers.com"),
  title: {
    default: "Kalpavruksha Developers | Crafting Spaces, Shaping Future",
    template: "%s | Kalpavruksha Developers",
  },
  description:
    "Kalpavruksha Developers presents Evara: 111 HMDA approved luxury villas on 6.35 acres at Dundigal, Exit No. 5, Hyderabad. Book a site visit.",
  openGraph: {
    type: "website",
    siteName: "Kalpavruksha Developers",
    locale: "en_IN",
    title: "Kalpavruksha Developers | Crafting Spaces, Shaping Future",
    description: "Evara: 111 HMDA approved luxury villas on 6.35 acres at Dundigal, Exit No. 5, Hyderabad.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Kalpavruksha Developers, Evara villas at Dundigal" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${brand.variable} ${num.variable}`}>
      <body>
        <Header />
        <BackBar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileBar />
        <SiteFx />
        <SamePageLinks />
      </body>
    </html>
  );
}
