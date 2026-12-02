import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });
const brand = Cinzel({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-brand" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kalpavrukshadevelopers.com"),
  title: {
    default: "Kalpavruksha Developers | Crafting Spaces, Shaping Future",
    template: "%s | Kalpavruksha Developers",
  },
  description:
    "Kalpavruksha Developers presents Evara: 111 HMDA approved luxury villas on 6.35 acres at Dundigal, Exit No. 5, Hyderabad. Book a site visit.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${brand.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
