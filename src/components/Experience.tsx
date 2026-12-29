import { experience } from "@/lib/data";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((job) => (
          <li
            key={job.title + job.period}
            className="border-b border-line py-10 first:pt-0 last:border-b-0 last:pb-0"
          >
            <p className="text-sm text-gold">{job.period}</p>
            <h3 className="mt-2 font-display text-3xl leading-tight">{job.title}</h3>
            <p className="mt-1.5 text-soft">
              {job.org}, {job.location}
            </p>
            {job.summary && <p className="mt-4 leading-relaxed text-soft">{job.summary}</p>}
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-gold">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
