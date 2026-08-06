import { SectionHeading } from "./SectionHeading";
import { about } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Profile" title="About" />
        <div className="text-muted leading-relaxed space-y-5 text-base sm:text-lg">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-zinc-200" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
