import Image from "next/image";
import { cvPath, facts, hero, person } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-28 sm:pt-36">
      <div className="grid items-end gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          <p className="text-gold">
            {person.role}, {person.location}
          </p>
          <h1 className="mt-5 font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
            {person.name}
          </h1>
          <p className="mt-7 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
            {hero.lead}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gold">{hero.areas}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-soft">{hero.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-semibold">
            <a
              href="#contact"
              className="rounded-full bg-gold px-6 py-3 text-background transition-colors hover:bg-foreground"
            >
              Get in touch
            </a>
            <a
              href="#experience"
              className="rounded-full border border-line px-6 py-3 transition-colors hover:border-gold hover:text-gold"
            >
              See my work
            </a>
            <a href={cvPath} download className="py-3 text-gold sm:px-2 underline-offset-4 hover:underline">
              Download CV (PDF)
            </a>
          </div>
        </div>

        <Image
          src="/photo.jpg"
          alt="Dhanushka Kariyawasam"
          width={480}
          height={479}
          sizes="(min-width: 1024px) 320px, 240px"
          loading="eager"
          fetchPriority="high"
          className="order-first aspect-[4/5] w-44 rounded-sm object-cover sm:w-60 lg:order-none lg:w-full"
        />
      </div>

      <dl className="mt-14 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:mt-20">
        {facts.map((fact) => (
          <div
            key={fact.value}
            className="flex flex-row-reverse items-baseline justify-end gap-5 border-b border-line py-4 last:border-b-0 sm:flex-col-reverse sm:gap-2 sm:border-b-0 sm:py-6 lg:py-10"
          >
            <dt className="max-w-60 text-sm leading-relaxed text-muted">{fact.label}</dt>
            <dd className="w-16 shrink-0 font-display text-3xl text-gold sm:w-auto sm:text-5xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
