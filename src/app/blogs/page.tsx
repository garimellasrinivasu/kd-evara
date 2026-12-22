import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs",
  description: "News, construction updates and guides from Kalpavruksha Developers.",
};

export default function Blogs() {
  return (
    <>
      <PageHero kicker="Blogs" title="News and updates" sub="Construction updates and stories from Kalpavruksha Developers." />
      <section className="section">
        <div className="wrap">
          <div className="bl-grid">
            {blogPosts.map((b) => (
              <Link key={b.slug} href={`/blogs/${b.slug}`} className="bl-card">
                <span className="bl-cover" style={{ position: "relative", overflow: "hidden", display: "block" }}>
                  {b.cover ? <Image src={b.cover} alt="" fill sizes="(max-width:760px) 100vw, 360px" /> : null}
                </span>
                <span className="bl-body">
                  <span className="bl-meta">{b.category} · {b.date}</span>
                  <span className="bl-title">{b.title}</span>
                  <span className="bl-ex">{b.excerpt}</span>
                  <span className="bl-more">Read more →</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
