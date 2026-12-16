import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import Image from "next/image";
import { Reveal } from "@/components/motion";
import { BrowserFrame, Button, ClosingCta, H2, Lead, Section, Shot, TextLink } from "@/components/site/ui";
import { getPlatform } from "@/content/catalog";

const p = getPlatform("adams");

export const metadata: Metadata = {
  title: "AdAMS, Advanced Asset and Infrastructure Management System",
  description: "AdAMS brings pavement condition, asset inventories, field recordings and work orders together on one map for the roads you manage.",
  alternates: { canonical: p.href },
};

const layers = [
  "Traffic signs",
  "Road conditions",
  "Road markings",
  "Work orders",
  "Guardrails",
  "Street lights",
  "Fire hydrants",
  "Poles",
  "Traffic lights",
  "Delineators",
];

const severity = [
  { level: "Level 1", label: "Minor", tone: "#76b043" },
  { level: "Level 2", label: "", tone: "#e9c234" },
  { level: "Level 3", label: "", tone: "#e8892b" },
  { level: "Level 4", label: "", tone: "#cf3f2a" },
  { level: "Level 5", label: "Critical", tone: "#8c1d1d" },
];

export default function AdamsPage() {
  return (
    <>
      {/* Opening: title on navy, then the real asset map across the full width */}
      <section className="-mt-[4.5rem] bg-navy pt-[4.5rem] text-white">
        <div className="wrap pt-14 pb-12 lg:pt-20">
          <p className="text-lg text-white/75">AdAMS, the {p.fullName}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="t-h1 max-w-[16ch] lg:col-span-7">Every sign, segment and work order on one map</h1>
            <div className="lg:col-span-5">
              <p className="text-[1.0625rem] leading-relaxed text-white/80 sm:text-lg">{p.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/request-a-demo">Request a demo</Button>
                <Button href={p.signIn!} kind="outline-light">
                  Sign in to AdAMS
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap pb-0">
          <BrowserFrame {...p.image} tone="navy" priority sizes="(min-width: 1280px) 1200px, 100vw" className="translate-y-16 lg:translate-y-24" />
        </div>
      </section>

      <Section className="pt-36 lg:pt-48" labelledBy="flow-title">
        <H2 id="flow-title">From a drive to a work order</H2>
        <div className="mt-14 grid gap-14 lg:grid-cols-3">
          <Reveal>
            <Shot
              src="/media/products/adams/drive-frame.webp"
              alt="A frame from a survey drive on a city street, seen through the windshield"
              width={821}
              height={460}
              imgClassName="aspect-[16/10] object-cover"
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
            <h3 className="mt-6 text-xl font-semibold">Record</h3>
            <p className="mt-2 leading-relaxed text-ink-2">
              Drive the network with a mounted camera or a phone running RoadLogger. Video and GPS upload once the vehicle is back on Wi-Fi.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Shot
              src="/media/rec74-frame.webp"
              alt="A survey frame of a parking lot entrance with a stop sign detected and boxed"
              width={1099}
              height={501}
              imgClassName="aspect-[16/10] object-cover"
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
            <h3 className="mt-6 text-xl font-semibold">Detect</h3>
            <p className="mt-2 leading-relaxed text-ink-2">
              Models find and classify signs, markings, lights, signals and pavement distress, follow each one across frames and fix its position on the map.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <Shot
              src="/media/products/adams/report-cover.webp"
              alt="The cover of a Road Asset Analysis and Assessment Report generated in AdAMS"
              width={691}
              height={440}
              imgClassName="aspect-[16/10] object-cover border border-rule"
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
            <h3 className="mt-6 text-xl font-semibold">Act</h3>
            <p className="mt-2 leading-relaxed text-ink-2">
              Open any point with its photo, condition and severity. Raise a work order, set an alert or export a report for your engineers.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="mist" labelledBy="signs-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="signs-title">A sign inventory you can check</H2>
            <Lead className="mt-5">
              Each sign is classified to its MUTCD code and kept with the frame it was seen in, its track through the video and its GPS position. Track IDs keep one
              sign from being counted twice when it appears in many frames.
            </Lead>
            <p className="mt-6 leading-relaxed text-ink-2">
              Open a recording to see what the models found, grouped by class, and jump to the exact moment each sign was seen.
            </p>
          </div>
          <div className="grid grid-cols-5 gap-4 lg:col-span-7">
            <Shot
              className="col-span-3"
              src="/media/rec74-summary.webp"
              alt="The sign detection summary for one recording, listing no parking, do not enter, stop and other sign classes with a count for each"
              width={746}
              height={1007}
              imgClassName="border border-rule"
              sizes="(min-width: 1024px) 30vw, 60vw"
            />
            <Shot
              className="col-span-2 self-end"
              src="/media/sign-card-r7-1.webp"
              alt="The record for one sign: MUTCD R7-1, track 23, its frame and its GPS position"
              width={480}
              height={374}
              imgClassName="border border-rule"
              sizes="(min-width: 1024px) 20vw, 40vw"
            />
          </div>
        </div>
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-2xl font-bold">Reviewed by a person</h3>
            <p className="mt-4 leading-relaxed text-ink-2">
              The annotation tool is where reviewers confirm what the models found. Here two signs on one post are labelled R3-7 and R8-3 before they enter the inventory.
            </p>
          </div>
          <BrowserFrame
            className="lg:col-span-8"
            src="/images/real/adams-annotate-r3-7-r8-3.webp"
            alt="The AdAMS annotation tool on a tree-lined street, with two signs on one post labelled R3-7 and R8-3"
            width={1285}
            height={727}
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </Section>

      <Section labelledBy="pave-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="pave-title">Pavement condition, graded so the worst comes first</H2>
            <Lead className="mt-5">
              Cracks, potholes and raveling are graded from Level 1 to Level 5, and each surveyed segment gets a condition and a ride quality score. Filter the map to
              see only the segments that need attention.
            </Lead>
            <ol className="mt-8 border-t border-rule">
              {severity.map((s) => (
                <li key={s.level} className="flex items-center gap-4 border-b border-rule py-3">
                  <span aria-hidden className="h-3 w-8" style={{ background: s.tone }} />
                  <span className="w-20 font-semibold text-ink">{s.level}</span>
                  <span className="text-ink-2">{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <BrowserFrame
              src="/media/products/adams/iri-map.webp"
              alt="The AdAMS road conditions map with segments coloured by ride quality and the condition filter open"
              width={1719}
              height={864}
              title="AdAMS · Road conditions"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
            <Shot
              className="mt-8"
              src="/media/products/adams/crack-detect.webp"
              alt="A rural road from the survey vehicle with detected cracks boxed in the lane"
              width={1320}
              height={760}
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </div>
        </div>
      </Section>

      <Section tone="navy" labelledBy="layers-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <H2 id="layers-title">Layers you switch on and off</H2>
            <Lead tone="navy" className="mt-5">
              Every survey adds to the same map. Filter by layer, project or condition, and open any point to see the evidence behind it.
            </Lead>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 border-t border-white/15">
              {layers.map((l) => (
                <li key={l} className="border-b border-white/15 py-3 text-white/80">
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <BrowserFrame
            className="lg:col-span-8"
            tone="navy"
            src="/media/products/adams/dashboard.webp"
            alt="The AdAMS dashboard with project totals, a map of recent activity and the condition breakdown"
            width={1709}
            height={693}
            title="AdAMS · Dashboard"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </Section>

      <Section labelledBy="team-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Image
              src="/images/real/adams-recordings-gyroscope.webp"
              alt="The AdAMS recordings workspace with nine survey legs, a road frame and the gyroscope trace"
              width={1295}
              height={727}
              className="h-auto w-full border border-rule"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
          <div className="lg:col-span-6">
            <H2 id="team-title">Built for a team, not one analyst</H2>
            <ul className="mt-8 space-y-5">
              <li>
                <p className="font-semibold text-ink">Shared recordings</p>
                <p className="mt-1 text-ink-2">Every drive, with its video, GPS and motion data, in a project library the whole team can open.</p>
              </li>
              <li>
                <p className="font-semibold text-ink">Work orders and alerts</p>
                <p className="mt-1 text-ink-2">Turn a defect into a work order, assign it and follow it to the repair.</p>
              </li>
              <li>
                <p className="font-semibold text-ink">Roles, sharing and an API</p>
                <p className="mt-1 text-ink-2">User roles and permissions for your staff and partners, and an API to connect your existing systems.</p>
              </li>
            </ul>
            <TextLink href="/services/roadway-data-collection" className="mt-8">
              Rather have us run the survey?
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="pfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="pfaq-title">Questions about AdAMS</H2>
          </div>
          <Accordion items={productFaqs["adams"]} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="See your roads in AdAMS" lead="Book a demo and we will show AdAMS with a survey like yours, and what it takes to load your network." />
    </>
  );
}
