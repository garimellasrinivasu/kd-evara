import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import ReadProgress from "@/components/ReadProgress";
import { blogPosts } from "@/data/blogs";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = blogPosts.find((x) => x.slug === slug);
  return b ? { title: b.title, description: b.excerpt } : {};
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const b = blogPosts.find((x) => x.slug === slug);
  if (!b) notFound();
  const words = b.body.join(" ").split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  const more = blogPosts.filter((x) => x.slug !== b.slug).slice(0, 3);
  const isUpdate = b.category.toLowerCase().includes("construction");

  return (
    <>
      <ReadProgress />
      <section className="ev-hero pj-hero bl-top">
        {b.cover && (
          <div className="ev-bg" aria-hidden="true">
            <Image src={b.cover} alt="" fill sizes="1280px" quality={90} priority unoptimized />
          </div>
        )}
        <div className="ev-shade" aria-hidden="true" />
        <div className="wrap ev-hero-grid">
          <div>
            <p className="kicker kicker-cream">{b.category}</p>
            <h1 className="pj-h1 bl-h1">{b.title}</h1>
            <p className="pj-sub">{b.date} · {mins} min read</p>
          </div>
        </div>
      </section>

      <section className="section bl-sec">
        <div className="wrap bl-article">
          <p className="bl-lede">{b.excerpt}</p>
          <span className="rule" />
          {b.coverNote && <p className="bl-note">{b.coverNote}</p>}
          {b.body.map((p, i) => (<p key={i} className="bl-p">{p}</p>))}
          <div className="bl-end">
            <Link className="btn btn-gold" href="/contact">Book a site visit</Link>
            {isUpdate && <Link className="btn btn-outline-dark" href="/gallery">Watch in the Gallery</Link>}
            <Link className="btn btn-outline-dark" href="/blogs">All blogs</Link>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section cream">
          <div className="wrap">
            <p className="kicker dark">Keep reading</p>
            <h2>More from our blog</h2>
            <span className="rule" />
            <div className="bl-grid">
              {more.map((m) => (
                <Link key={m.slug} href={`/blogs/${m.slug}`} className="bl-card">
                  <span className="bl-cover" style={{ position: "relative", overflow: "hidden", display: "block" }}>
                    {m.cover ? <Image src={m.cover} alt="" fill sizes="(max-width:760px) 100vw, 360px" /> : null}
                  </span>
                  <span className="bl-body">
                    <span className="bl-meta">{m.category} · {m.date}</span>
                    <span className="bl-title">{m.title}</span>
                    <span className="bl-ex">{m.excerpt}</span>
                    <span className="bl-more">Read more →</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
