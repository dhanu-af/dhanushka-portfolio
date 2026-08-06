import { SectionHeading } from "./SectionHeading";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Capabilities" title="Skills" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="rounded-2xl card-surface p-6">
              <div className="text-xs font-semibold tracking-widest text-gradient-gold mb-4 uppercase">
                {group.category}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-white/[0.06] px-3 py-1 text-xs text-zinc-400"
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
