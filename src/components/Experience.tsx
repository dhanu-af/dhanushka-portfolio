import { SectionHeading } from "./SectionHeading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Employment Record" title="Experience" />

        <div className="relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-border hidden sm:block" />

          <div className="space-y-10">
            {experience.map((entry) => (
              <div key={`${entry.title}-${entry.period}`} className="relative flex gap-6">
                <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-gold text-black text-lg z-10">
                  {entry.icon}
                </div>

                <div className="flex-1 rounded-2xl card-surface p-6">
                  <div className="text-xs text-muted mb-2">
                    {entry.period}
                    <span className="mx-2 text-white/30">·</span>
                    {entry.duration}
                    <span className="mx-2 text-white/30">·</span>
                    {entry.location}
                  </div>
                  <h3 className="font-serif-display text-xl mb-1">{entry.title}</h3>
                  <div className="text-sm text-muted mb-4">{entry.org}</div>

                  {entry.description && (
                    <p className="text-sm text-muted leading-relaxed mb-4">
                      {entry.description}
                    </p>
                  )}

                  {entry.highlights && (
                    <ul className="space-y-2 mb-4">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
                          <span className="text-gradient-gold mt-0.5">✦</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.tags && (
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-white/[0.06] px-2.5 py-1 text-xs text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
