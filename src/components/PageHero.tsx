export default function PageHero({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="kicker kicker-cream">{kicker}</p>
        <h1>{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
    </section>
  );
}
