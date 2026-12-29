import Image from "next/image";
import { hero, heroStats } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative pt-40 pb-28 px-6 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 50% 0%, rgba(212,175,55,0.15), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-3xl text-center">
        <Image
          src="/photo.jpg"
          alt="Portrait of Dhanushka Kariyawasam"
          width={112}
          height={112}
          priority
          className="mx-auto mb-8 h-28 w-28 rounded-full object-cover border-2 border-gold-start/60"
        />

        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted mb-8">
          {hero.eyebrow}
        </div>

        <h1 className="font-serif-display text-5xl sm:text-6xl leading-[1.05] mb-6">
          {hero.name}
        </h1>

        <p className="text-lg sm:text-xl text-gradient-gold font-medium mb-4">{hero.tagline}</p>

        <p className="max-w-xl mx-auto text-muted leading-relaxed mb-10">{hero.sub}</p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-gradient-gold text-black text-sm font-semibold px-6 py-3 glow-gold hover:opacity-90 transition-opacity"
          >
            Get in touch
          </a>
          <a
            href="#experience"
            className="inline-flex items-center rounded-full border border-border bg-card text-white text-sm font-semibold px-6 py-3 hover:bg-white/[0.06] transition-colors"
          >
            See my work
          </a>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif-display text-3xl sm:text-4xl text-gradient-gold mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
