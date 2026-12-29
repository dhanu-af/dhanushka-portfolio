import { ventures } from "@/lib/data";
import { Section } from "./Section";

export function Ventures() {
  return (
    <Section id="ventures" title="Ventures I've founded">
      <div className="grid gap-12 sm:grid-cols-2">
        {ventures.map((v) => (
          <div key={v.title}>
            <p className="text-sm text-gold">{v.meta}</p>
            <h3 className="mt-2 font-display text-2xl leading-snug">{v.title}</h3>
            <p className="mt-3 leading-relaxed text-soft">{v.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
