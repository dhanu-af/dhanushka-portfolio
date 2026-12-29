import { certifications, education, type Credential } from "@/lib/data";
import { Section } from "./Section";

function CredentialList({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div>
      <h3 className="font-semibold text-gold">{title}</h3>
      <ul className="mt-3 border-t border-line">
        {items.map((c) => (
          <li
            key={c.title}
            className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[1fr_auto]"
          >
            <div>
              <p className="font-medium leading-snug">{c.title}</p>
              <p className="mt-1 text-sm text-muted">{c.org}</p>
            </div>
            {c.date && <p className="text-sm text-muted">{c.date}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education and certificates">
      <div className="space-y-14">
        {education.map((g) => (
          <CredentialList key={g.group} title={`Qualifications, ${g.group}`} items={g.items} />
        ))}
        <CredentialList title="Food safety, quality and workplace training" items={certifications} />
      </div>
    </Section>
  );
}
