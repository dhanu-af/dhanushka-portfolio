export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center mb-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-gradient-gold uppercase mb-4">
        {eyebrow}
      </p>
      <h2 className="font-serif-display text-4xl sm:text-5xl mb-4">{title}</h2>
      {description && <p className="text-muted text-base leading-relaxed">{description}</p>}
    </div>
  );
}
