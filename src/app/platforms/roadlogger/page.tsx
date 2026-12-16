import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import Image from "next/image";
import { BeforeAfter } from "@/components/site/before-after";
import { BrowserFrame, Button, ClosingCta, H2, Lead, PageOpening, Section, TextLink } from "@/components/site/ui";
import { getPlatform } from "@/content/catalog";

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
      <PageOpening
        crumbs={[{ label: "Platforms", href: "/platforms" }]}
        title="A phone on the dashboard is a survey vehicle"
        lead={p.summary}
        actions={
          <>
            <Button href="/request-a-demo">Request a demo</Button>
            <Button href={p.signIn!} kind="outline-light">
              Sign in
            </Button>
          </>
        }
        aside={
          <div className="flex items-end justify-center gap-6">
            <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} priority className="h-auto w-[46%] max-w-[16rem]" sizes="16rem" />
            <Image
              src="/media/products/roadlogger/visit-2.webp"
              alt="A RoadLogger inspection photo of cracked concrete at the edge of a painted curb"
              width={720}
              height={1280}
              className="mb-10 h-auto w-[38%] max-w-[12rem] border border-white/15"
              sizes="12rem"
            />
          </div>
        }
      />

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
          <BrowserFrame
            className="lg:col-span-8"
            tone="navy"
            src="/images/real/road-operation-center.webp"
            alt="The Road Operation Center dashboard: active defect network on a map of Fargo, the action queue and severity breakdown"
            width={1293}
            height={727}
            title="Road Operation Center · Dashboard"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
        <BrowserFrame
          className="mt-14"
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
