import RevealGroup from "./RevealGroup";

export type Milestone = { when: string; title: string; text: string };

// Five-step journey; the steps rise into place one after another.
export default function Journey({ steps }: { steps: Milestone[] }) {
  return (
    <RevealGroup className="ab-journey">
      {steps.map((s) => (
        <div key={s.when} className="ab-step">
          <span className="ab-dot" aria-hidden="true" />
          <strong>{s.when}</strong>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </RevealGroup>
  );
}
