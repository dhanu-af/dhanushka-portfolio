import type { Metadata, Viewport } from "next";
import {
  capabilities,
  certifications,
  education,
  experience,
  hero,
  moreSystems,
  moreSystemsNote,
  moreSystemsTitle,
  person,
  results,
  siteUrl,
  systems,
  ventures,
} from "@/lib/data";

// Printable, single-column CV. `npm run cv` turns this page into the PDF in /public.
export const metadata: Metadata = {
  title: `${person.name} CV`,
  robots: { index: false },
};

// Light scheme, otherwise the PDF page margins print black.
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const h2 = "mt-4 mb-1.5 border-b border-neutral-300 pb-1 text-[11pt] font-bold break-after-avoid";
const list = "mt-1 list-disc space-y-0.5 pl-4 [&>li]:break-inside-avoid";

export default function CvPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[210mm] bg-white p-8 text-[9.2pt] leading-[1.4] text-neutral-900 print:max-w-none print:p-0">
      <h1 className="font-display text-[30pt] leading-none">{person.name}</h1>
      <p className="mt-2 text-[11pt] font-semibold">{person.role}</p>
      <p className="mt-1 text-neutral-700">
        {person.location} | <a href={`mailto:${person.email}`}>{person.email}</a> |{" "}
        <a href={`mailto:${person.email2}`}>{person.email2}</a> |{" "}
        <a href={person.linkedin}>LinkedIn</a> | <a href={siteUrl} className="whitespace-nowrap">{siteUrl.replace("https://", "")}</a>
      </p>

      <h2 className={h2}>Profile</h2>
      <p>
        {hero.lead} {hero.sub} Qualified in finance and human resource management, with current food
        safety auditing and HACCP training.
      </p>
      <p className="mt-1">
        <strong>Experience across:</strong> {hero.areas}
      </p>

      <h2 className={h2}>Key achievements</h2>
      <ul className={list}>
        {results.map((r) => (
          <li key={r.title}>
            <strong>{r.title}.</strong> {r.body}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Experience</h2>
      {experience.map((job) => (
        <section key={job.title + job.period} className="mb-3">
          <h3 className="font-bold break-after-avoid">
            {job.title}, {job.org}
          </h3>
          <p className="text-neutral-700 break-after-avoid">
            {job.period} | {job.location}
          </p>
          {job.summary && <p className="mt-1">{job.summary}</p>}
          <ul className={list}>
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2 className={h2}>Education</h2>
      <ul className={list}>
        {education.flatMap((g) => g.items).map((c) => (
          <li key={c.title}>
            {c.title}, {c.org}
            {c.date && `, ${c.date}`}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Certificates and training</h2>
      <ul className={list}>
        {certifications.map((c) => (
          <li key={c.title}>
            {c.title}, {c.org}
            {c.date && `, ${c.date}`}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Skills</h2>
      {capabilities.map((g) => (
        <p key={g.title} className="mb-1 break-inside-avoid">
          <strong>{g.title}:</strong> {g.items.join("; ")}
        </p>
      ))}
      <p>
        <strong>Languages:</strong> {person.languages}
      </p>

      <h2 className={h2}>Ventures</h2>
      <ul className={list}>
        {ventures.map((v) => (
          <li key={v.title}>
            <strong>
              {v.title} ({v.meta.toLowerCase()}).
            </strong>{" "}
            {v.body}
          </li>
        ))}
      </ul>

      <h2 className={h2}>Independent software and engineering projects</h2>
      <ul className={list}>
        {systems.map((s) => (
          <li key={s.name}>
            <strong>
              {s.name} ({s.status.toLowerCase()}).
            </strong>{" "}
            {s.body}
          </li>
        ))}
      </ul>
      <p className="mt-2">
        <strong>{moreSystemsTitle}.</strong> {moreSystemsNote}{" "}
        {moreSystems.map((m) => `${m.industry}: ${m.items}.`).join(" ")}
      </p>

      <p className="mt-5">References available on request.</p>
    </main>
  );
}
