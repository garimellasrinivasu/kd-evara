import type { Metadata } from "next";
import ShowcasePage, { showcaseMetadata } from "@/components/arcadia/ShowcasePage";
import { aravindam } from "@/data/showcases";

export const metadata: Metadata = showcaseMetadata(aravindam);

export default function Page() {
  return <ShowcasePage project={aravindam} />;
}
