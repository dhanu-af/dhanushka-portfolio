import { results } from "@/lib/data";
import { Section } from "./Section";

export function Results() {
  return (
    <Section
      id="results"
      title="What I changed on the floor"
      intro="From my work as Encapsulation & Blending Supervisor and, since August 2026, as Production Supervisor & Planner."
    >
      <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {results.map((r) => (
          <div key={r.title}>
            <h3 className="font-display text-2xl leading-snug">{r.title}</h3>
            <p className="mt-3 leading-relaxed text-soft">{r.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
