import { capabilities } from "@/lib/data";
import { Section } from "./Section";

export function Capabilities() {
  return (
    <Section id="capabilities" title="Machinery and skills">
      <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {capabilities.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold text-gold">{group.title}</h3>
            <ul className="mt-3 space-y-1.5 leading-relaxed text-soft">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
