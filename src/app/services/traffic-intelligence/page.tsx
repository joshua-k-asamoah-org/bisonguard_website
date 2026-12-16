import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { ConflictPoints } from "@/components/site/figures";
import Image from "next/image";
import { ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { StatBand, StickyStory } from "@/components/site/patterns";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("traffic-intelligence");

export const metadata: Metadata = {
  title: "Traffic intelligence assessment and analysis",
  description:
    "Intersection safety audits with TTC and PET, signal retiming and coordination, maintenance prioritization and network performance reporting.",
  alternates: { canonical: s.href },
};

const chapters = [
  { id: "safety", n: "01", title: "Intersection safety audits" },
  { id: "signals", n: "02", title: "Signal retiming and coordination" },
  { id: "maintenance", n: "03", title: "Maintenance prioritization" },
  { id: "reporting", n: "04", title: "Network performance reporting" },
];

const sources = [
  { kind: "Pavement", what: "PCI by segment, distress type and severity", from: "Pavement condition surveys, AdAMS" },
  { kind: "Assets", what: "Sign and roadside asset inventory with condition", from: "Asset extraction, AdAMS" },
  { kind: "Traffic", what: "Turning movements, classes, speed, delay and queues", from: "Traffic data collection, Turnflow, TMC" },
  { kind: "Safety", what: "Conflicts measured in video, alongside your crash history", from: "Video analysis, your crash records" },
];

function Screen({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="w-full overflow-hidden border border-rule bg-white shadow-frame">
      <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" />
    </div>
  );
}

const faqs = [
  { q: "What are TTC and PET?", a: "Surrogate safety measures. Time to collision is how long until two road users would collide if both kept their speed and path. Post-encroachment time is the gap between one road user leaving a conflict area and the next arriving in it." },
  { q: "Do you use our crash records?", a: "Yes. Conflicts measured in video are read alongside your crash history before we recommend countermeasures." },
  { q: "Do you evaluate a new timing plan after it goes in?", a: "Yes. Signal retiming includes a before-and-after evaluation of corridor performance." },
  { q: "What does the deliverable look like?", a: "Technical reports, a prioritized list of recommendations and performance dashboards your stakeholders can use directly." },
];

export default function TrafficIntelligencePage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/hero/road-2.webp", alt: "A busy city intersection with turning traffic, seen from directly above", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Traffic intelligence"
        title="Traffic intelligence assessment and analysis"
        lead="Where the risk is, how the network is performing and where the next dollar should go."
        cta={{ label: "Discuss a study", href: "/contact" }}
      />
      {/* /HERO */}

      {/* Four analyses: the picture changes as each one scrolls by */}
      <Section labelledBy="work-title">
        <H2 id="work-title">Four kinds of analysis</H2>
        <StickyStory
          className="mt-6"
          steps={[
            {
              title: chapters[0].title,
              text: (
                <>
                  <p>
                    Crashes are rare, so waiting for them to pile up is a slow way to find a dangerous intersection. We measure near misses in video with surrogate
                    safety measures, read them alongside your crash history and recommend countermeasures in order of priority.
                  </p>
                  <dl className="mt-6 space-y-4 text-[0.9375rem]">
                    <div className="border-l-2 border-orange pl-4">
                      <dt className="font-semibold text-ink">TTC, time to collision</dt>
                      <dd className="mt-1">How long until two road users would collide if both kept their speed and path.</dd>
                    </div>
                    <div className="border-l-2 border-orange pl-4">
                      <dt className="font-semibold text-ink">PET, post-encroachment time</dt>
                      <dd className="mt-1">The gap between one road user leaving a conflict area and the next one arriving in it.</dd>
                    </div>
                  </dl>
                </>
              ),
              media: (
                <div className="w-full max-w-[26rem] bg-mist p-6">
                  <ConflictPoints />
                </div>
              ),
            },
            {
              title: chapters[1].title,
              text: "Timing plans drift out of step with traffic as a corridor changes. We build time-of-day plans and arterial coordination from current turning movement counts, then measure the corridor again after the change so you can see what it did.",
              media: <Screen src="/media/products/turnflow/results.webp" alt="Turnflow count results for a camera: vehicles counted, movement passages and the run details" w={1380} h={868} />,
            },
            {
              title: chapters[2].title,
              text: "Pavement and asset needs ranked by condition, risk and budget. The result is a list your team can defend in a maintenance plan or a capital improvement program, with every segment traceable to the survey that rated it.",
              media: <Screen src="/media/products/adams/iri-map.webp" alt="An AdAMS map of surveyed roads coloured by condition, with the condition filter open" w={1719} h={864} />,
            },
            {
              title: chapters[3].title,
              text: "Dashboards and reports that track condition, safety and operations across your network over time. Each survey and study adds to the same record, so the trend is visible to council, leadership and funders without anyone rebuilding a spreadsheet.",
              media: <Screen src="/media/products/tmc/dashboard.webp" alt="The TMC operations dashboard: camera, recording and analysis totals above a map of connected cameras" w={1500} h={560} />,
            },
          ]}
        />
      </Section>

      {/* Conflict points as figures */}
      <section aria-labelledby="conflict-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <H2 id="conflict-title" className="max-w-[24ch]">
            Where vehicle paths meet at a four-leg intersection
          </H2>
          <StatBand
            className="mt-14 md:!grid-cols-4"
            stats={[
              { value: "16", label: "Crossing points, where paths cut across each other" },
              { value: "8", label: "Merging points, where paths join" },
              { value: "8", label: "Diverging points, where paths split" },
              { value: "32", label: "Conflict points in all, with two-way approaches" },
            ]}
          />
        </div>
      </section>

      {/* Sources: four inputs slide in toward the study */}
      <Section tone="mist" labelledBy="sources-title">
        <div className="max-w-[44rem]">
          <H2 id="sources-title">What goes into the analysis</H2>
          <Lead className="mt-5">Most studies draw on more than one of these. Where you already hold the data, we start from yours.</Lead>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_minmax(14rem,18rem)_1fr] lg:items-center">
          <div className="grid gap-4">
            {sources.slice(0, 2).map((r, i) => (
              <div key={r.kind} data-reveal="left" suppressHydrationWarning style={{ ["--d" as string]: `${i * 120}ms` }} className="lift border border-rule bg-white p-6">
                <p className="font-serif text-xl font-bold">{r.kind}</p>
                <p className="mt-2 text-ink-2">{r.what}</p>
                <p className="mt-3 text-[0.9375rem] text-ink-2">
                  <span className="font-semibold text-ink">From: </span>
                  {r.from}
                </p>
              </div>
            ))}
          </div>
          <div data-reveal="scale" suppressHydrationWarning style={{ ["--d" as string]: "300ms" }} className="flex aspect-square flex-col items-center justify-center bg-navy p-6 text-center text-white">
            <p className="font-serif text-[1.75rem] leading-tight font-bold">Your study</p>
            <p className="mt-3 text-[0.9375rem] leading-snug text-white/75">Technical reports, prioritized recommendations and performance dashboards</p>
          </div>
          <div className="grid gap-4">
            {sources.slice(2).map((r, i) => (
              <div key={r.kind} data-reveal="right" suppressHydrationWarning style={{ ["--d" as string]: `${i * 120}ms` }} className="lift border border-rule bg-white p-6">
                <p className="font-serif text-xl font-bold">{r.kind}</p>
                <p className="mt-2 text-ink-2">{r.what}</p>
                <p className="mt-3 text-[0.9375rem] text-ink-2">
                  <span className="font-semibold text-ink">From: </span>
                  {r.from}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Questions about our analysis</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Have a question about your network?" lead="Tell us what you need to decide and the data you already hold. We will suggest the study that answers it." />
    </>
  );
}
