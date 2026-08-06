import { contact } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 border-t border-border">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-gradient-gold uppercase mb-4">
          {contact.eyebrow}
        </p>
        <h2 className="font-serif-display text-4xl sm:text-5xl mb-6">{contact.title}</h2>
        <p className="text-muted mb-10">{contact.lead}</p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center rounded-full bg-gradient-gold text-black text-sm font-semibold px-6 py-3 glow-gold hover:opacity-90 transition-opacity"
          >
            {contact.email}
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border bg-card text-white text-sm font-semibold px-6 py-3 hover:bg-white/[0.06] transition-colors"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}
