import type { Metadata } from "next";
import ShowcasePage, { showcaseMetadata } from "@/components/arcadia/ShowcasePage";
import { redfern } from "@/data/showcases";

export const metadata: Metadata = showcaseMetadata(redfern);

export default function Page() {
  return <ShowcasePage project={redfern} />;
}
