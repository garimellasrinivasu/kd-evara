import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { company } from "@/data/site";
import ArcadiaPage from "./ArcadiaPage";
import { showcaseHtml, type Showcase } from "./showcase";
import "./arcadia-premium.css";
import "./showcase.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export function showcaseMetadata(p: Showcase): Metadata {
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: p.name, description: p.description, images: [{ url: p.hero.src, width: p.hero.w, height: p.hero.h, alt: p.hero.alt }] },
  };
}

export default function ShowcasePage({ project }: { project: Showcase }) {
  return <ArcadiaPage name={project.name} html={showcaseHtml(project)} whatsapp={company.whatsapp} className={`sc-page ${project.theme} ${jakarta.variable}`} />;
}
