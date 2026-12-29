import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Results } from "@/components/Results";
import { Experience } from "@/components/Experience";
import { Systems } from "@/components/Systems";
import { Capabilities } from "@/components/Capabilities";
import { Education } from "@/components/Education";
import { Ventures } from "@/components/Ventures";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { person, siteUrl } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  image: `${siteUrl}/photo.jpg`,
  email: `mailto:${person.email}`,
  sameAs: [person.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gold Coast",
    addressRegion: "QLD",
    addressCountry: "AU",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main"
        className="sr-only z-[60] bg-gold px-4 py-2 font-semibold text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Results />
        <Experience />
        <Education />
        <Capabilities />
        <Ventures />
        <Systems />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
