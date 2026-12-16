import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import { BeforeAfter } from "@/components/site/before-after";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { getPlatform } from "@/content/catalog";
import { DeskAndPhone, Desktop, real } from "@/components/site/devices";
import { PhotoHero } from "@/components/site/photo-hero";

const p = getPlatform("roadlogger");

export const metadata: Metadata = {
  title: "RoadLogger",
  description:
    "RoadLogger turns a smartphone into a roadway data collection instrument. Crews record video, GPS and motion data and report defects that become cases in the Road Operation Center.",
  alternates: { canonical: p.href },
};

const stages = [
  { name: "Open", text: "A defect reported from the field, with photos and location." },
  { name: "Under review", text: "Waiting for an engineer to triage it." },
  { name: "Monitoring", text: "Not urgent yet. Revisited to track how it wears." },
  { name: "In progress", text: "A repair is scheduled or under way." },
  { name: "Resolved", text: "Closed only after the repair is checked with a phone inspection." },
];

const sensors = [
  { name: "Video", text: "The road ahead, from a phone on the dashboard" },
  { name: "GPS", text: "Where each frame was taken" },
  { name: "Accelerometer", text: "Bumps and jolts from the road surface" },
  { name: "Gyroscope", text: "How the vehicle pitches and rolls" },
];

export default function RoadLoggerPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/site/guardrail.webp", alt: "A freshly paved road curving between pine trees under a clear sky", position: "50% 60%" }}
        section="Platforms"
        sectionHref="/platforms"
        crumb="RoadLogger"
        title="A phone on the dashboard is a survey vehicle"
        lead={p.summary}
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      <section className="bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="t-h2 lg:col-span-6">From a crew&apos;s phone to the Road Operation Center</h2>
            <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              A defect reported on the drive becomes a case on the map, ranked by severity, with an action queue for supervisors.
            </p>
          </div>
          <div className="mt-12 rounded-2xl bg-navy px-5 pt-8 pb-6 sm:px-10 sm:pt-12 lg:px-14 lg:pt-14 lg:pb-10">
            <DeskAndPhone shot={real.roc} phoneAt="right" className="mx-auto max-w-[66rem]" />
          </div>
        </div>
      </section>

      <Section labelledBy="sensors-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="sensors-title">No survey vehicle needed</H2>
            <Lead className="mt-5">
              Inspectors and maintenance crews record on the drives they already make. With no signal, reports wait on the phone and send when it reconnects.
              Recordings sync to the cloud and land in a shared project library.
            </Lead>
          </div>
          <dl className="grid grid-cols-2 border-t border-rule lg:col-span-7">
            {sensors.map((s, i) => (
              <div key={s.name} className={`border-b border-rule py-6 ${i % 2 === 0 ? "pr-6" : "border-l pl-6"}`}>
                <dt className="font-serif text-2xl font-bold text-ink">{s.name}</dt>
                <dd className="mt-2 text-ink-2">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="mist" labelledBy="case-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="case-title">The same crack, visit after visit</H2>
            <Lead className="mt-5">
              Each time a crew passes a reported defect, the new photo is added to its case. Engineers compare visits side by side to see whether it is getting worse and
              how fast.
            </Lead>
          </div>
          <div className="flex justify-center lg:col-span-7">
            <BeforeAfter
              className="w-full max-w-sm"
              width={720}
              height={1280}
              before={{ src: "/media/products/roadlogger/visit-1.webp", alt: "First inspection photo of a crack in concrete beside a painted curb", label: "First visit" }}
              after={{ src: "/media/products/roadlogger/visit-2.webp", alt: "Later inspection photo of the same crack", label: "Later visit" }}
            />
          </div>
        </div>
        <BrowserFrame
          className="mt-16"
          src="/media/products/roadlogger/card.webp"
          alt="A RoadLogger defect case for a block crack: current severity Level 4, three inspection visits and the progression analysis with a before and after slider"
          width={1396}
          height={873}
          title="Road Operation Center · Defect case"
          sizes="(min-width: 1024px) 80vw, 100vw"
        />
      </Section>

      <Section labelledBy="life-title">
        <H2 id="life-title">Every case has a status and an owner</H2>
        <Lead className="mt-5">Reports from the field become cases in the Road Operation Center. Each one moves through five stages.</Lead>
        <ol className="mt-12 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((s, i) => (
            <li key={s.name} className="bg-white p-6">
              <span className="font-mono text-sm text-orange-btn">{i + 1}</span>
              <p className="mt-2 text-lg font-semibold text-ink">{s.name}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="navy" labelledBy="roc-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <H2 id="roc-title">The Road Operation Center</H2>
            <Lead tone="navy" className="mt-5">
              Supervisors see every open case on a map, ranked by severity, with an action queue for what needs a decision today.
            </Lead>
            <TextLink href="/services/roadway-data-collection#roadlogger" tone="navy" className="mt-6">
              RoadLogger as a service
            </TextLink>
          </div>
          <p className="text-[1.0625rem] leading-relaxed text-white/80 lg:col-span-7 lg:col-start-6">
            Every case links back to the drive it came from: the video, the route on the map and the phone&apos;s motion readings for the whole recording.
          </p>
        </div>
        <Desktop shot={real.recordings} className="mt-14" />
        <BrowserFrame
          className="mt-10"
          tone="navy"
          src="/media/products/roadlogger/ops-map.webp"
          alt="A wide map strip of the Road Operation Center with case pins and the case list beside it"
          width={1706}
          height={344}
          title="Road Operation Center · Map"
          sizes="(min-width: 1280px) 1200px, 100vw"
        />
      </Section>

      <Section tone="mist" labelledBy="pfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="pfaq-title">Questions about RoadLogger</H2>
          </div>
          <Accordion items={productFaqs["roadlogger"]} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Put RoadLogger on your crews' phones" lead="We will show the app, the Road Operation Center and how a report becomes a case, and talk through a pilot with your team." />
    </>
  );
}
