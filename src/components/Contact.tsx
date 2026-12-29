import { contact, cvPath, person } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:py-36">
        <h2
          id="contact-title"
          className="max-w-4xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
        >
          {contact.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{contact.lead}</p>
        <div className="mt-10 flex flex-col items-start gap-5">
          {[person.email, person.email2].map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="font-display text-2xl text-gold underline decoration-1 underline-offset-8 transition-colors hover:text-foreground sm:text-4xl"
            >
              {email}
            </a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-medium">
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 underline-offset-4 hover:text-gold hover:underline"
          >
            LinkedIn profile
          </a>
          <a href={cvPath} download className="py-2 underline-offset-4 hover:text-gold hover:underline">
            Download CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
