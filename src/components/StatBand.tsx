import CountUp from "./CountUp";

type Stat = { to: number; suffix?: string; decimals?: number; label: string };

// Navy band of headline figures that count up when scrolled into view.
export default function StatBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="ab-band" aria-label="Kalpavruksha Developers at a glance">
      <div className="wrap ab-band-row" style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}>
        {stats.map((s) => (
          <div key={s.label} className="ab-stat">
            <strong><CountUp to={s.to} suffix={s.suffix ?? ""} decimals={s.decimals ?? 0} /></strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
