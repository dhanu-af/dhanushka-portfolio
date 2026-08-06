import { SectionHeading } from "./SectionHeading";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Credentials Log" title="Licenses & Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div key={cert.title} className="rounded-2xl card-surface p-6">
              <h4 className="font-medium text-white mb-2 leading-snug">{cert.title}</h4>
              <p className="text-xs text-muted">{cert.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
