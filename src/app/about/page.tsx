import type { Metadata } from "next";
import Image from "next/image";
import { AboutIntro } from "@/components/site/about-intro";
import { ClosingCta, H2, Section } from "@/components/site/ui";
import { team } from "@/content/team";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "About us",
  description:
    "InfiniCity Labs is a smart infrastructure company. Meet the team behind our road data collection, AI analysis and engineering for transportation agencies.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/meeting.webp", alt: "A team meeting around a long table in a bright office", position: "50% 45%" }}
        section="About"
        title="About InfiniCity Labs"
        lead="Who we are, what we work toward and the people leading the work."
      />

      <AboutIntro />

      {/* Team */}
      <Section tone="navy" id="team" labelledBy="team-title">
        <H2 id="team-title">Our team</H2>
        <ul data-reveal="stagger" suppressHydrationWarning className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.id} style={{ ["--i" as string]: i }}>
              <div className="relative aspect-square overflow-hidden bg-surface">
                {m.image ? (
                  <Image src={m.image} alt={`Portrait of ${m.name}`} fill className="object-cover object-top" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw" />
                ) : (
                  <span aria-hidden className="flex h-full items-center justify-center border border-line font-serif text-6xl text-white/40">
                    {m.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-serif text-[1.375rem] leading-tight font-bold text-white">{m.name}</h3>
              {m.role && <p className="mt-1.5 text-sm font-medium text-orange">{m.role}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
