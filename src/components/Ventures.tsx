import { SectionHeading } from "./SectionHeading";
import { ventures } from "@/lib/data";

export function Ventures() {
  return (
    <section id="ventures" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Founded & Operated" title="Ventures I've Founded." />

        <div className="grid sm:grid-cols-2 gap-6">
          {ventures.map((venture) => (
            <div key={venture.title} className="flex flex-col rounded-2xl card-surface p-7">
              <div className="text-3xl mb-4">{venture.icon}</div>
              <h3 className="font-serif-display text-xl mb-2">{venture.title}</h3>
              <p className="text-xs text-muted mb-4">{venture.meta}</p>
              <p className="text-sm text-muted leading-relaxed mb-5">{venture.description}</p>

              <ul className="space-y-2 mb-6">
                {venture.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-gradient-gold mt-0.5">✦</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto">
                {venture.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-white/[0.06] px-2.5 py-1 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
