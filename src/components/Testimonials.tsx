import { testimonials } from "@/data/site";
import ScrollMark from "./ScrollMark";

type T = { name: string; project?: string; text: string };

const placeholder: T = {
  name: "Customer name",
  project: "Project",
  text: "A genuine customer review will appear here once it is added.",
};

function Card({ t, dark }: { t: T; dark?: boolean }) {
  return (
    <figure className={`tv-card${dark ? " dark" : ""}`}>
      <div className="tv-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“{t.text}”</blockquote>
      <figcaption>
        <strong>{t.name}</strong>
        {t.project && <small>{t.project}</small>}
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  // Real reviews first; remaining slots show placeholders (a real review is never repeated).
  const list: T[] = [...testimonials];
  while (list.length < 8) list.push(placeholder);
  const cols: T[][] = [[], []];
  list.forEach((t, i) => cols[i % 2].push(t));
  const dirs = ["up", "down"];

  return (
    <section className="section tv" id="testimonials">
      <div className="wrap">
        <div className="tv-head">
          <p className="kicker dark">Customer testimonials</p>
          <h2>Customers who trusted us.<br />Homes delivered with care.</h2>
          <span className="rule mid" />
        </div>

        <div className="tv-stage">
        <ScrollMark text="CLIENTS SAY" />
        <div className="tv-cols" aria-label="Customer reviews">
          {cols.map((c, ci) => (
            <div key={ci} className={`tv-col ${dirs[ci]}${ci === 1 ? " mid" : ""}`}>
              <div className="tv-track">
                {[...c, ...c].map((t, i) => (
                  <Card key={i} t={t} dark={ci === 1} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="tv-mobile" aria-label="Customer reviews">
          {list.map((t, i) => (
            <Card key={i} t={t} dark={i % 2 === 1} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
