import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta, H2, Section, TextLink } from "@/components/site/ui";
import { ParallaxBreak, Statement, Ticker } from "@/components/site/patterns";
import { platforms, services } from "@/content/catalog";
import { office } from "@/content/company";
import { team } from "@/content/team";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "About us",
  description:
    "InfiniCity Labs is a smart infrastructure company in Fargo, North Dakota, spun out of the SMART Lab at North Dakota State University.",
  alternates: { canonical: "/about" },
};

const facts = [
  { k: "Headquarters", v: office.city },
  { k: "Origin", v: office.origin },
  { k: "Expertise", v: "Pavement, roadway assets, traffic and safety" },
  { k: "Platforms", v: platforms.map((p) => p.name).join(", ") },
];

export default function AboutPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/meeting.webp", alt: "A team meeting around a long table in a bright office", position: "50% 45%" }}
        section="About"
        title="A smart infrastructure company from Fargo"
        lead="Automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities."
      />

      {/* What we do: one sentence that fills in, then the facts */}
      <section aria-labelledby="what-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-32">
        <div className="wrap">
          <h2 id="what-title" className="text-lg font-semibold text-ink-2">
            Less time in the field, records that stay current
          </h2>
          <Statement
            className="mt-6 max-w-[30ch] text-[2rem] leading-[1.2] sm:text-[2.75rem] lg:text-[3.25rem]"
            text="Surveys go out of date, sign inventories live in spreadsheets and traffic counts are taken once and filed away. We help agencies keep their records current and put maintenance money where it matters most."
          />
          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-7">
              <p>
                A survey vehicle or a crew&apos;s phone collects the video, our models extract what is in it, and an engineer checks the result before it is delivered.
              </p>
              <p>
                The same software we use is available to agencies that want to run studies themselves:{" "}
                {platforms.map((p, i) => (
                  <span key={p.slug}>
                    <Link href={p.href} className="ulink font-semibold text-ink">
                      {p.name}
                    </Link>
                    {i < platforms.length - 2 ? ", " : i === platforms.length - 2 ? " and " : "."}
                  </span>
                ))}
              </p>
            </div>
            <dl data-reveal="stagger" suppressHydrationWarning className="self-start border-t border-ink/20 lg:col-span-4 lg:col-start-9">
              {facts.map((f, i) => (
                <div key={f.k} style={{ ["--i" as string]: i }} className="border-b border-rule py-4">
                  <dt className="text-sm text-ink-3">{f.k}</dt>
                  <dd className="mt-1 font-semibold text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Origin: full-width photo that drifts */}
      <ParallaxBreak src="/media/site/interchange.webp" alt="A highway bridge over a railway and fields, seen from directly above" height="min-h-[32rem] md:min-h-[75svh]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <H2 id="origin-title" className="lg:col-span-5">
            Started in a university lab
          </H2>
          <div data-reveal="up" suppressHydrationWarning className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed text-white/90">
              The company grew out of applied research at the SMART Lab at North Dakota State University, in computer vision and transportation engineering. The research
              continues, and it is where new capabilities in our platforms start.
            </p>
            <TextLink href="/research" tone="navy" className="mt-6">
              Our research areas
            </TextLink>
          </div>
        </div>
      </ParallaxBreak>

      {/* What we hold ourselves to */}
      <Section labelledBy="standard-title">
        <H2 id="standard-title">What we hold ourselves to</H2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div data-reveal="up" suppressHydrationWarning className="border-t-4 border-orange pt-6">
            <p className="font-serif text-[3rem] leading-none font-bold text-ink/15">01</p>
            <h3 className="mt-3 font-serif text-[1.75rem] font-bold">Accurate, verifiable data</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Every number we deliver can be traced to the frame or clip it came from. Ratings follow published standards such as ASTM D6433, signs carry their MUTCD code
              and a trained reviewer checks every detection.
            </p>
          </div>
          <div data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "150ms" }} className="border-t-4 border-ink pt-6">
            <p className="font-serif text-[3rem] leading-none font-bold text-ink/15">02</p>
            <h3 className="mt-3 font-serif text-[1.75rem] font-bold">Recommendations you can stand behind</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Our engineers write recommendations for the people who have to defend them to a council, a board or a funder. Better information leads to better roads.
            </p>
          </div>
        </div>
      </Section>

      <Ticker items={[...services.map((x) => x.short), ...platforms.map((x) => x.name)]} tone="navy" seconds={55} />

      {team.length > 0 && (
        <Section tone="mist" labelledBy="team-title">
          <H2 id="team-title">The team</H2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.id}>
                {m.image && (
                  <Image src={m.image} alt={`Portrait of ${m.name}`} width={600} height={600} className="aspect-square h-auto w-full object-cover" sizes="(min-width: 1024px) 22vw, 50vw" />
                )}
                <p className="mt-4 font-semibold text-ink">{m.name}</p>
                <p className="text-sm text-ink-3">{m.role}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{m.bio}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="mist" labelledBy="office-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <H2 id="office-title" className="lg:col-span-5">
            Where to find us
          </H2>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <dt className="text-sm text-ink-3">Office</dt>
              <dd className="mt-1 font-semibold">{office.city}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-3">Hours</dt>
              <dd className="mt-1 font-semibold">{office.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-3">Email</dt>
              <dd className="mt-1 font-semibold">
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
