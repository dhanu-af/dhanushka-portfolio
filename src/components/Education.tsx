import { SectionHeading } from "./SectionHeading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Diplomas & Coursework" title="Education" />

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((item) => (
            <div key={item.title} className="rounded-2xl card-surface p-6">
              <h3 className="font-serif-display text-lg mb-1">{item.title}</h3>
              <p className="text-xs text-gradient-gold mb-3">{item.meta}</p>
              {item.description && (
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
