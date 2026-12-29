import type { ReactNode } from "react";

/** Page section: heading in a sticky left column, content on the right. */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className="font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-md leading-relaxed text-muted">{intro}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
