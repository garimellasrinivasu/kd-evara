import { testimonials } from "@/data/site";
import RevealGroup from "./RevealGroup";
import ScrollMark from "./ScrollMark";

type T = { name: string; project?: string; text: string };

const placeholder: T = {
  name: "Customer name",
  project: "Project",
  text: "A genuine customer review will appear here once it is added.",
};

// Small quote cards shown together on the navy band; they rise into place one after another.
export default function Testimonials() {
  const list: T[] = testimonials.length ? testimonials : [placeholder];

  return (
    <section className="section tv" id="testimonials">
      <div className="wrap">
        <div className="tv-head">
          <p className="kicker dark">Customer testimonials</p>
          <h2>Customers who trusted us.<br />Homes delivered with care.</h2>
          <span className="rule mid" />
        </div>

        <div className="tv-stage">
          <ScrollMark text="CLIENTS SAY" range={0.08} />
          <RevealGroup className="tg" threshold={0.1}>
            {list.map((t, i) => (
              <figure key={i} className="tg-card">
                <span className="tg-mark" aria-hidden="true">“</span>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  {t.project && <small>{t.project}</small>}
                </figcaption>
              </figure>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
