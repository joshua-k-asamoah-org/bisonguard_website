import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta, H2, Section, TextLink } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { office } from "@/content/company";
import { team } from "@/content/team";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "About us",
  description:
    "InfiniCity Labs is a smart infrastructure company: automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities.",
  alternates: { canonical: "/about" },
};

const facts = [
  { k: "Expertise", v: "Pavement, roadway assets, traffic and safety" },
  { k: "Products", v: platforms.map((p) => p.name).join(", ") },
];

export default function AboutPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/meeting.webp", alt: "A team meeting around a long table in a bright office", position: "50% 45%" }}
        section="About"
        title="A smart infrastructure company"
        lead="Automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities."
      />

      <Section labelledBy="what-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <H2 id="what-title">Less time in the field, records that stay current</H2>
            <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-ink-2">
              <p>
                Agencies spend a lot of time and money finding out what condition their roads are in. Surveys go out of date, sign inventories live in spreadsheets, and
                traffic counts are taken once and filed away.
              </p>
              <p>
                We help them spend less time in the field, keep asset records current and direct maintenance budgets where they matter most. A survey vehicle or a
                crew&apos;s phone collects the video, our models extract what is in it, and an engineer checks the result before it is delivered.
              </p>
              <p>
                The same software we use is available to agencies that want to run studies themselves: {platforms.map((p, i) => (
                  <span key={p.slug}>
                    <Link href={p.href} className="ulink font-medium text-ink">
                      {p.name}
                    </Link>
                    {i < platforms.length - 2 ? ", " : i === platforms.length - 2 ? " and " : "."}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <dl className="self-start border-t border-ink/20 lg:col-span-4 lg:col-start-9">
            {facts.map((f) => (
              <div key={f.k} className="border-b border-rule py-4">
                <dt className="text-sm text-ink-3">{f.k}</dt>
                <dd className="mt-1 font-medium text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Origin */}
      <Section tone="navy" labelledBy="origin-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <H2 id="origin-title" className="lg:col-span-5">
            Started in applied research
          </H2>
          <div data-reveal="up" suppressHydrationWarning className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed text-white/90">
              The company grew out of applied research in computer vision and transportation engineering. The research
              continues, and it is where new capabilities in our products start.
            </p>
            <TextLink href="/research" tone="navy" className="mt-6">
              Our research areas
            </TextLink>
          </div>
        </div>
      </Section>

      {/* What we hold ourselves to */}
      <Section labelledBy="standard-title">
        <H2 id="standard-title">What we hold ourselves to</H2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div data-reveal="up" suppressHydrationWarning className="border-t-4 border-orange pt-6">
            <p className="font-serif text-[3rem] leading-none font-normal text-ink/15">01</p>
            <h3 className="mt-3 font-serif text-[1.75rem] font-normal">Accurate, verifiable data</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Every number we deliver can be traced to the frame or clip it came from. Ratings follow published standards such as ASTM D6433, signs carry their MUTCD code
              and a trained reviewer checks every detection.
            </p>
          </div>
          <div data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "150ms" }} className="border-t-4 border-ink pt-6">
            <p className="font-serif text-[3rem] leading-none font-normal text-ink/15">02</p>
            <h3 className="mt-3 font-serif text-[1.75rem] font-normal">Recommendations you can stand behind</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Our engineers write recommendations for the people who have to defend them to a council, a board or a funder. Better information leads to better roads.
            </p>
          </div>
        </div>
      </Section>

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
              <p className="mt-1.5 text-sm font-medium text-orange">{m.role}</p>
              {m.bio && <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">{m.bio}</p>}
              {m.links && (
                <ul className="mt-4 flex gap-5 text-sm">
                  {m.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="ulink font-medium text-white">
                        {l.label}
                        <span className="sr-only"> for {m.name} (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="office-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <H2 id="office-title" className="lg:col-span-5">
            How to reach us
          </H2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <dt className="text-sm text-ink-3">Hours</dt>
              <dd className="mt-1 font-medium">{office.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-3">Email</dt>
              <dd className="mt-1 font-medium">
                <a href="mailto:info@infinicitylabs.org" className="ulink">
                  info@infinicitylabs.org
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
