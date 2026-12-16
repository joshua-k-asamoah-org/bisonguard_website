import type { Metadata } from "next";
import Image from "next/image";
import { Accordion } from "@/components/site/motion-bits";
import { ConflictPoints } from "@/components/site/figures";
import { BrowserFrame, Button, ClosingCta, Deliverables, H2, Lead, Section, Shot } from "@/components/site/ui";
import { getService } from "@/content/catalog";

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

function Chapter({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-rule pt-10">
      <p className="font-mono text-sm text-orange-btn">{n}</p>
      <h3 id={`${id}-title`} className="mt-2 font-serif text-[1.75rem] leading-tight font-bold sm:text-[2rem]">
        {title}
      </h3>
      {children}
    </article>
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
      <section className="relative isolate -mt-20 flex min-h-[32rem] items-center overflow-clip bg-navy text-white md:min-h-[68svh]">
        <Image
          src="/media/products/turnflow/camera9-source.webp"
          alt="An intersection seen from a high traffic camera, with all four approaches and the street sign in view"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-navy/80" />
        <div className="wrap pt-32 pb-20 text-center">
          <h1 className="t-h1 mx-auto max-w-[18ch]">Traffic intelligence assessment and analysis</h1>
          <p className="mx-auto mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
            Where the risk is, how the network is performing and where the next dollar should go.
          </p>
          <div className="mt-9 flex justify-center">
            <Button href="/contact" kind="white">
              Discuss a study
            </Button>
          </div>
        </div>
      </section>
      {/* /HERO */}

      <Section labelledBy="work-title">
        <h2 id="work-title" className="sr-only">
          Four kinds of analysis
        </h2>
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="Analyses on this page" className="lg:col-span-3">
            <ol className="space-y-1 lg:sticky lg:top-28">
              {chapters.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="flex min-h-11 items-center gap-3 text-[0.9375rem] text-ink-2 hover:text-ink">
                    <span className="font-mono text-sm text-ink-3">{c.n}</span>
                    {c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-24 lg:col-span-9">
            <Chapter {...chapters[0]}>
              <div className="mt-6 grid gap-10 xl:grid-cols-2">
                <div>
                  <p className="text-[1.0625rem] leading-relaxed text-ink-2">
                    Crashes are rare, so waiting for them to pile up is a slow way to find a dangerous intersection. We measure near misses in video with surrogate safety
                    measures, read them alongside your crash history and recommend countermeasures in order of priority.
                  </p>
                  <dl className="mt-8 space-y-5">
                    <div className="border-l-2 border-ink/20 pl-4">
                      <dt className="font-semibold text-ink">TTC, time to collision</dt>
                      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">
                        How long until two road users would collide if both kept their speed and path. The shorter it gets, the closer the call.
                      </dd>
                    </div>
                    <div className="border-l-2 border-ink/20 pl-4">
                      <dt className="font-semibold text-ink">PET, post-encroachment time</dt>
                      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">
                        The gap between one road user leaving a conflict area and the next one arriving in it.
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="bg-mist p-6">
                  <ConflictPoints />
                  <p className="mt-4 text-sm leading-relaxed text-ink-3">
                    A four-leg intersection with two-way approaches has 32 points where vehicle paths can meet: 16 crossing, 8 merging and 8 diverging.
                  </p>
                </div>
              </div>
            </Chapter>

            <Chapter {...chapters[1]}>
              <p className="mt-6 max-w-[44rem] text-[1.0625rem] leading-relaxed text-ink-2">
                Timing plans drift out of step with traffic as a corridor changes. We build time-of-day plans and arterial coordination from current turning movement
                counts, then measure the corridor again after the change so you can see what it did.
              </p>
              <BrowserFrame
                className="mt-8"
                src="/media/products/turnflow/results.webp"
                alt="Turnflow count results for a camera: vehicles counted, movement passages and the run details"
                width={1380}
                height={868}
                title="Turnflow · Count results"
                sizes="(min-width: 1024px) 65vw, 100vw"
              />
            </Chapter>

            <Chapter {...chapters[2]}>
              <p className="mt-6 max-w-[44rem] text-[1.0625rem] leading-relaxed text-ink-2">
                Pavement and asset needs ranked by condition, risk and budget. The result is a list your team can defend in a maintenance plan or a capital improvement
                program, with every segment traceable to the survey that rated it.
              </p>
              <BrowserFrame
                className="mt-8"
                src="/media/products/adams/iri-map.webp"
                alt="An AdAMS map of surveyed roads coloured by condition, with the condition filter open"
                width={1719}
                height={864}
                title="AdAMS · Road conditions"
                sizes="(min-width: 1024px) 65vw, 100vw"
              />
            </Chapter>

            <Chapter {...chapters[3]}>
              <div className="mt-6 grid gap-10 xl:grid-cols-12 xl:items-start">
                <p className="text-[1.0625rem] leading-relaxed text-ink-2 xl:col-span-7">
                  Dashboards and reports that track condition, safety and operations across your network over time. Each survey and study adds to the same record, so the
                  trend is visible to council, leadership and funders without anyone rebuilding a spreadsheet.
                </p>
                <Shot
                  className="xl:col-span-5"
                  src="/media/products/adams/report-cover.webp"
                  alt="The cover of a Road Asset Analysis and Assessment Report generated in AdAMS, listing distress detection in its contents"
                  width={691}
                  height={440}
                  imgClassName="border border-rule"
                  sizes="(min-width: 1280px) 30vw, 100vw"
                />
              </div>
              <BrowserFrame
                className="mt-10"
                src="/media/products/tmc/dashboard.webp"
                alt="The TMC operations dashboard: camera, recording and analysis totals above a map of connected cameras"
                width={1500}
                height={560}
                title="TMC · Dashboard"
                sizes="(min-width: 1024px) 65vw, 100vw"
              />
            </Chapter>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="sources-title">
        <H2 id="sources-title">What goes into the analysis</H2>
        <Lead className="mt-5">Most studies draw on more than one of these. Where you already hold the data, we start from yours.</Lead>
        <dl className="mt-10 border-t border-rule md:hidden">
          {sources.map((r) => (
            <div key={r.kind} className="border-b border-rule py-5">
              <dt className="font-serif text-lg font-bold">{r.kind}</dt>
              <dd className="mt-2 text-ink-2">{r.what}</dd>
              <dd className="mt-1 text-ink-2">
                <span className="font-semibold text-ink">From: </span>
                {r.from}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/30 text-sm text-ink-3">
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Data
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  What it tells us
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Where it comes from
                </th>
              </tr>
            </thead>
            <tbody>
              {sources.map((r) => (
                <tr key={r.kind} className="border-b border-rule align-top">
                  <th scope="row" className="py-4 pr-6 font-serif text-lg font-bold">
                    {r.kind}
                  </th>
                  <td className="py-4 pr-6 text-ink-2">{r.what}</td>
                  <td className="py-4 text-ink-2">{r.from}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Deliverables className="mt-12 max-w-[40rem]">Technical reports, prioritized recommendations and performance dashboards.</Deliverables>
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
