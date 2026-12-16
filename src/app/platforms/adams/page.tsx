import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import Image from "next/image";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { Bento, OffsetSplit, StickyStory } from "@/components/site/patterns";
import { getPlatform } from "@/content/catalog";
import { DeskAndPhone, real } from "@/components/site/devices";
import { PhotoHero } from "@/components/site/photo-hero";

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
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/site/paving.webp", alt: "A paving machine laying fresh asphalt on a residential street, with the crew beside it", position: "50% 55%" }}
        section="Platforms"
        sectionHref="/platforms"
        crumb="AdAMS"
        title="AdAMS, the Advanced Asset and Infrastructure Management System"
        lead={p.summary}
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      <section className="bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="t-h2 lg:col-span-6">Every sign, segment and work order on one map</h2>
            <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              The assets map of Fargo: signs found on survey routes, each with its MUTCD code, its frame and its position. RoadLogger recordings from the field land on
              the same map.
            </p>
          </div>
          <DeskAndPhone shot={real.assetsMap} phoneAt="left" className="mx-auto mt-12 max-w-[70rem]" />
        </div>
      </section>

      {/* From a drive to a work order: pinned picture, steps scroll past */}
      <Section labelledBy="flow-title">
        <H2 id="flow-title">From a drive to a work order</H2>
        <StickyStory
          className="mt-6"
          steps={[
            {
              title: "Record",
              text: "Drive the network with a mounted camera or a phone running RoadLogger. Video and GPS upload once the vehicle is back on Wi-Fi.",
              media: <div className="w-full overflow-hidden border border-rule bg-white shadow-frame"><Image src="/media/products/adams/drive-frame.webp" alt="A frame from a survey drive on a city street, seen through the windshield" width={821} height={460} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" /></div>,
            },
            {
              title: "Detect",
              text: "Models find and classify signs, markings, lights, signals and pavement distress, follow each one across frames and fix its position on the map.",
              media: <div className="w-full overflow-hidden border border-rule bg-white shadow-frame"><Image src="/media/rec74-frame.webp" alt="A survey frame of a parking lot entrance with a stop sign detected and boxed" width={1099} height={501} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" /></div>,
            },
            {
              title: "Review",
              text: "Reviewers confirm what the models found in the annotation tool, as with the two signs on one post labelled R3-7 and R8-3, before they enter the inventory.",
              media: <div className="w-full overflow-hidden border border-rule bg-white shadow-frame"><Image src="/images/real/adams-annotate-r3-7-r8-3.webp" alt="The AdAMS annotation tool with two signs labelled R3-7 and R8-3 by a reviewer" width={1285} height={727} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" /></div>,
            },
            {
              title: "Act",
              text: "Open any point with its photo, condition and severity. Raise a work order, set an alert or export a report for your engineers.",
              media: <div className="w-full overflow-hidden border border-rule bg-white shadow-frame"><Image src="/media/products/adams/report-cover.webp" alt="The cover of a Road Asset Analysis and Assessment Report generated in AdAMS" width={691} height={440} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" /></div>,
            },
          ]}
        />
      </Section>

      {/* Signs: a grid of the real records */}
      <Section tone="mist" labelledBy="signs-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="signs-title" className="lg:col-span-6">
            A sign inventory you can check
          </H2>
          <Lead className="lg:col-span-6">
            Each sign is classified to its MUTCD code and kept with the frame it was seen in, its track through the video and its GPS position. Track IDs keep one sign
            from being counted twice when it appears in many frames.
          </Lead>
        </div>
        <Bento
          className="mt-12"
          items={[
            { src: "/media/products/adams/sign-detect.webp", alt: "A downtown street frame with a stop sign detected and labelled by the model", w: 1621, h: 560, span: "col-span-2 row-span-1 lg:col-span-4", title: "Found in the video" },
            { src: "/media/rec74-summary.webp", alt: "The sign detection summary for one recording, with a count for each sign class", w: 746, h: 1007, span: "col-span-1 row-span-2 lg:col-span-2", fit: "contain", pos: "50% 0%" },
            { src: "/media/sign-card-r7-1.webp", alt: "The record for one sign: MUTCD R7-1, track 23, its frame and its GPS position", w: 480, h: 374, span: "col-span-1 row-span-1 lg:col-span-2", fit: "contain" },
            { src: "/media/products/adams/hero-stop.webp", alt: "A downtown street from a survey vehicle, with a stop sign detected ahead", w: 1920, h: 1080, span: "col-span-2 row-span-1 lg:col-span-2", title: "Kept with its frame" },
          ]}
        />
      </Section>

      {/* Pavement: severity bars grow from Level 1 to Level 5 */}
      <Section labelledBy="pave-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="pave-title">Pavement condition, graded so the worst comes first</H2>
            <Lead className="mt-5">
              Cracks, potholes and raveling are graded from Level 1 to Level 5, and each surveyed segment gets a condition and a ride quality score. Filter the map to
              see only the segments that need attention.
            </Lead>
            <ol data-reveal="stagger" suppressHydrationWarning className="mt-10 space-y-3">
              {severity.map((sv, i) => (
                <li key={sv.level} style={{ ["--i" as string]: i }} className="flex items-center gap-4">
                  <span className="w-16 shrink-0 font-semibold text-ink">{sv.level}</span>
                  <span className="relative h-7 flex-1">
                    <span aria-hidden className="sev-bar absolute inset-y-0 left-0" style={{ background: sv.tone, width: `${36 + i * 16}%`, ["--i" as string]: i }} />
                  </span>
                  <span className="w-16 text-right text-ink-2">{sv.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <div data-reveal="clip" suppressHydrationWarning>
              <div>
                <BrowserFrame
                  src="/media/products/adams/iri-map.webp"
                  alt="The AdAMS road conditions map with segments coloured by ride quality and the condition filter open"
                  width={1719}
                  height={864}
                  title="AdAMS · Road conditions"
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              </div>
            </div>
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
            <ul data-reveal="stagger" suppressHydrationWarning className="mt-8 grid grid-cols-2 gap-x-6 border-t border-white/15">
              {layers.map((l, i) => (
                <li key={l} style={{ ["--i" as string]: i }} className="border-b border-white/15 py-3 text-white/80">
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

      {/* Team: the recordings screen over an orange block */}
      <section aria-labelledby="team-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <OffsetSplit
            block="mist"
            media={
              <Image
                src="/images/real/adams-recordings-gyroscope.webp"
                alt="The AdAMS recordings workspace with nine survey legs, a road frame and the gyroscope trace"
                width={1295}
                height={727}
                className="block h-auto w-full border border-rule shadow-frame"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            }
          >
            <H2 id="team-title">Built for a team, not one analyst</H2>
            <ul data-reveal="stagger" suppressHydrationWarning className="mt-8 space-y-5">
              <li style={{ ["--i" as string]: 0 }}>
                <p className="font-semibold text-ink">Shared recordings</p>
                <p className="mt-1 text-ink-2">Every drive, with its video, GPS and motion data, in a project library the whole team can open.</p>
              </li>
              <li style={{ ["--i" as string]: 1 }}>
                <p className="font-semibold text-ink">Work orders and alerts</p>
                <p className="mt-1 text-ink-2">Turn a defect into a work order, assign it and follow it to the repair.</p>
              </li>
              <li style={{ ["--i" as string]: 2 }}>
                <p className="font-semibold text-ink">Roles, sharing and an API</p>
                <p className="mt-1 text-ink-2">User roles and permissions for your staff and partners, and an API to connect your existing systems.</p>
              </li>
            </ul>
            <TextLink href="/services/roadway-data-collection" className="mt-8">
              Rather have us run the survey?
            </TextLink>
          </OffsetSplit>
        </div>
      </section>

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
