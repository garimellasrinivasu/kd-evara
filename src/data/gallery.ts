// Helpers that read the synced gallery (src/data/gallery.generated.json, made by scripts/sync-media.mjs)
// so the rest of the site always shows the current Desktop-folder photos.
import generated from "./gallery.generated.json";

type Item = { type: string; src: string; alt: string; caption: string };
const cats = (generated as { categories: { slug: string; items: Item[] }[] }).categories;

const photos = (prefix: string) =>
  (cats.find((c) => c.slug.startsWith(prefix))?.items ?? []).filter((i) => i.type === "image");

export const eastVillas = () => photos("villas-elevation-and-plan-east");
export const westVillas = () => photos("villas-elevation-and-plan-west");
export const clubhousePhotos = () => photos("clubhouse");

/** East and West villa elevations, alternating, so any picker gets a mix. */
export function villaElevations(): { src: string; alt: string }[] {
  const e = eastVillas(), w = westVillas(), out: Item[] = [];
  for (let i = 0; i < Math.max(e.length, w.length); i++) { if (e[i]) out.push(e[i]); if (w[i]) out.push(w[i]); }
  return out.map((i, n) => ({ src: i.src, alt: `Evara villa elevation ${n + 1}` }));
}

export const FALLBACK_IMAGE = "/evara/evara-dark.png";

/** Poster frame of the first construction-update video, used as a cover image. */
export function constructionCover(): string | null {
  const c = cats.find((x) => x.slug.startsWith("construction"));
  const v = c?.items.find((i) => i.type === "video") as (Item & { poster?: string }) | undefined;
  return v?.poster ?? null;
}
