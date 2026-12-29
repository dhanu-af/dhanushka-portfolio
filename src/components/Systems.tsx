import {
  moreSystems,
  moreSystemsNote,
  moreSystemsTitle,
  systems,
  systemsIntro,
  type SystemStatus,
} from "@/lib/data";
import { Section } from "./Section";

const statusStyle: Record<SystemStatus, string> = {
  Live: "bg-gold text-background",
  Pilot: "border border-gold text-gold",
  Prototype: "border border-line text-muted",
};

export function Systems() {
  return (
    <Section id="systems" title="Systems I've built" intro={systemsIntro}>
      <ul>
        {systems.map((s) => (
          <li
            key={s.name}
            className="grid gap-3 border-b border-line py-7 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:gap-8"
          >
            <div className="flex items-center gap-3 self-start sm:block">
              <h3 className="font-display text-2xl leading-tight">{s.name}</h3>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold sm:mt-2.5 ${statusStyle[s.status]}`}
              >
                {s.status}
              </span>
            </div>
            <div className="leading-relaxed text-soft">
              <p>{s.body}</p>
              {s.href && (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block py-1 font-medium text-gold underline-offset-4 hover:underline"
                >
                  Visit {s.name}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 font-display text-3xl leading-tight">{moreSystemsTitle}</h3>
      <p className="mt-2 text-muted">{moreSystemsNote}</p>
      <dl className="mt-6 border-t border-line">
        {moreSystems.map((m) => (
          <div
            key={m.industry}
            className="grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-[13rem_1fr] sm:gap-8"
          >
            <dt className="font-semibold text-gold">{m.industry}</dt>
            <dd className="leading-relaxed text-soft">{m.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
