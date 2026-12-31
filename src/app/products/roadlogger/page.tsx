import type { Metadata } from "next";
import Image from "next/image";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import { BeforeAfter } from "@/components/site/before-after";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { ScrollZoom } from "@/components/site/patterns";
import { ProductJsonLd } from "@/components/json-ld";
import { getPlatform } from "@/content/catalog";
import { DeskAndPhone, Desktop, app, real } from "@/components/site/devices";
import { PhotoHero } from "@/components/site/photo-hero";

const p = getPlatform("roadlogger");

export const metadata: Metadata = {
  title: "RoadLogger mobile road survey app",
  description:
    "RoadLogger turns a smartphone into a road survey tool. Crews record video, GPS and motion data, and report defects that become repair cases.",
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
      <ProductJsonLd product={p} />
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/site/guardrail.webp", alt: "A freshly paved road curving between pine trees under a clear sky", position: "50% 60%" }}
        section="Products"
        sectionHref="/products"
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

      {/* Sensors: four tiles, one after another */}
      <section aria-labelledby="sensors-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <H2 id="sensors-title" className="lg:col-span-6">
              No survey vehicle needed
            </H2>
            <Lead tone="navy" className="lg:col-span-6">
              Inspectors and maintenance crews record on the drives they already make. With no signal, reports wait on the phone and send when it reconnects.
              Recordings sync to the cloud and land in a shared project library.
            </Lead>
          </div>
          <dl data-reveal="stagger" suppressHydrationWarning className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {sensors.map((s, i) => (
              <div key={s.name} style={{ ["--i" as string]: i }} className="relative overflow-hidden bg-navy p-7 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-500 hover:after:scale-x-100 lg:min-h-[15rem]">
                <dt className="font-serif text-[2rem] leading-none font-normal">
                  <span aria-hidden className="mb-6 block text-lg font-bold text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.name}
                </dt>
                <dd className="mt-3 text-white/70">{s.text}</dd>
              </div>
            ))}
          </dl>
          <Desktop shot={real.recordings} sizes="(min-width: 1280px) 1100px, 100vw" className="mx-auto mt-14 max-w-[70rem]" />
        </div>
      </section>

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

      {/* Case lifecycle: a track that fills from Open to Resolved */}
      <Section labelledBy="life-title">
        <H2 id="life-title">Every case has a status and an owner</H2>
        <Lead className="mt-5">Reports from the field become cases in the Road Operation Center. Each one moves through five stages.</Lead>
        <div data-reveal="draw" suppressHydrationWarning className="relative mt-14">
          <svg aria-hidden viewBox="0 0 1000 4" preserveAspectRatio="none" className="absolute top-[1.125rem] left-0 hidden h-1 w-full lg:block">
            <path d="M0 2 H1000" stroke="#dde1e7" strokeWidth="4" />
            <path className="draw" pathLength={1} style={{ ["--i" as string]: 0, transitionDuration: "2200ms" }} d="M0 2 H1000" stroke="#ff5f1f" strokeWidth="4" />
          </svg>
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {stages.map((st, i) => (
              <li key={st.name}>
                <svg aria-hidden viewBox="0 0 40 40" className="h-10 w-10">
                  <circle className="pop" style={{ ["--i" as string]: 6 + i * 12 }} cx="20" cy="20" r="18" fill={i === stages.length - 1 ? "#12151c" : "#ff5f1f"} />
                  <text className="pop" style={{ ["--i" as string]: 6 + i * 12 }} x="20" y="26" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" fontFamily="var(--font-arvo)">
                    {i + 1}
                  </text>
                </svg>
                <p className="mt-4 font-serif text-xl font-bold text-ink">{st.name}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <Desktop shot={app.rocCase} light sizes="(min-width: 1280px) 1000px, 100vw" className="mx-auto mt-16 max-w-5xl" />
      </Section>

      {/* Road Operation Center: the recordings screen grows to full width */}
      <section aria-labelledby="roc-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="roc-title" className="lg:col-span-5">
            The Road Operation Center
          </H2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.0625rem] leading-relaxed text-white/80">
              Supervisors see every open case on a map, ranked by severity, with an action queue. Every case links back to the drive it came from: the video, the route on
              the map and the phone&apos;s motion readings.
            </p>
            <TextLink href="/services/roadway-data-collection#roadlogger" tone="navy" className="mt-5">
              RoadLogger as a service
            </TextLink>
          </div>
        </div>
        <ScrollZoom className="mx-auto mt-14 max-w-[81rem]">
          <Image src={app.rocDashboard.src} alt={app.rocDashboard.alt} width={app.rocDashboard.width} height={app.rocDashboard.height} sizes="(min-width: 1296px) 1296px, 100vw" className="block h-auto w-full" />
        </ScrollZoom>
        <div className="wrap mt-10">
          <BrowserFrame
            tone="navy"
            src="/media/products/roadlogger/ops-map.webp"
            alt="A wide map strip of the Road Operation Center with case pins and the case list beside it"
            width={1706}
            height={344}
            title="Road Operation Center · Map"
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </div>
      </section>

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
