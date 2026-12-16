import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta, H2, Section, TextLink } from "@/components/site/ui";
import { platforms, services } from "@/content/catalog";
import { office } from "@/content/company";
import { team } from "@/content/team";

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
      <section className="relative isolate flex min-h-[30rem] items-end overflow-clip bg-paper text-ink [color-scheme:light] md:min-h-[66svh]">
        <Image
          src="/images/real/adams-assets-map-fargo.webp"
          alt="The AdAMS assets map of Fargo, around North Dakota State University, with the signs found on our survey routes"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center] grayscale"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-paper via-paper/85 to-paper/10 max-md:bg-paper/80" />
        <div className="wrap py-16 lg:py-24">
          <h1 className="t-display max-w-[13ch]">A smart infrastructure company from Fargo</h1>
          <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-2 sm:text-lg">
            Automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities. These are the streets we tested it on.
          </p>
        </div>
      </section>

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
                    <Link href={p.href} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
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
                <dd className="mt-1 font-semibold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="navy" labelledBy="origin-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <H2 id="origin-title" className="lg:col-span-5">
            Started in a university lab
          </H2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed text-white/85">
              The company grew out of applied research at the SMART Lab at North Dakota State University, in computer vision and transportation engineering. The research
              continues, and it is where new capabilities in our platforms start.
            </p>
            <TextLink href="/research" tone="navy" className="mt-8">
              Our research areas
            </TextLink>
          </div>
        </div>
      </Section>

      <Section labelledBy="standard-title">
        <H2 id="standard-title">What we hold ourselves to</H2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="border-t-2 border-ink pt-6">
            <h3 className="text-xl font-semibold">Accurate, verifiable data</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Every number we deliver can be traced to the frame or clip it came from. Ratings follow published standards such as ASTM D6433, signs carry their MUTCD
              code and a trained reviewer checks every detection.
            </p>
          </div>
          <div className="border-t-2 border-ink pt-6">
            <h3 className="text-xl font-semibold">Recommendations you can stand behind</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              Our engineers write recommendations for the people who have to defend them to a council, a board or a funder. Better information leads to better roads.
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-sm font-semibold text-ink">What we do</h3>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="text-ink-2 underline decoration-orange decoration-2 underline-offset-4 hover:text-ink">
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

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

      <Section tone="navy" labelledBy="office-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <H2 id="office-title" className="lg:col-span-5">
            Where to find us
          </H2>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <dt className="text-sm text-white/60">Office</dt>
              <dd className="mt-1 font-semibold">{office.city}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Hours</dt>
              <dd className="mt-1 font-semibold">{office.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Email</dt>
              <dd className="mt-1 font-semibold">
                <a href="mailto:info@infinicitylabs.org" className="underline decoration-orange decoration-2 underline-offset-4">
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
