export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogs";
import { completedProjects, otherOngoing } from "@/data/projects";


const base = "https://kalpavrukshadevelopers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/about/leadership", "/project", "/project/evara", "/gallery", "/blogs", "/location", "/contact", "/brochure"];
  const slugs = [...completedProjects.map((p) => `/project/${p.slug}`), ...otherOngoing.map((p) => `/project/${p.slug}`), ...blogPosts.map((b) => `/blogs/${b.slug}`)];
  return [...pages, ...slugs].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
