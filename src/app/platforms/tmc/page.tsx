import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import Image from "next/image";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { ScreenTabs, Statement } from "@/components/site/patterns";
import { getPlatform } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const p = getPlatform("tmc");

export const metadata: Metadata = {
  title: "TMC, Traffic Management Control System",
  description: "TMC brings your traffic cameras into one workspace: watch them live, record on a schedule, and turn footage into volume, speed, occupancy and density.",
  alternates: { canonical: p.href },
};

const features = [
  { title: "Live monitoring", text: "A wall of live feeds and a map of every camera, with its status at a glance." },
  { title: "Scheduled recording", text: "Record on a schedule or on demand. Recordings are stored and searchable by camera and time." },
  { title: "Volume", text: "Vehicle counts over any interval, ready for corridor and signal timing work." },
  { title: "Speed", text: "Speed profiles along a camera's field of view, from the same footage." },
  { title: "Occupancy and density", text: "How full each approach is and for how long, measured from video." },
  { title: "Alerts and reports", text: "Operational alerts for your team and a report for every analysis." },
];

const wall = [
  { src: "/media/products/tmc/cam-shrewsbury.webp", w: 661, h: 326, alt: "Highway camera with a truck boxed by the detection model" },
  { src: "/media/products/tmc/cam-141.webp", w: 434, h: 229, alt: "Highway camera at night with oncoming headlights" },
  { src: "/media/products/tmc/cam-lindbergh.webp", w: 360, h: 229, alt: "Highway camera at night with traffic in both directions" },
  { src: "/media/products/turnflow/camera9-source.webp", w: 1920, h: 1080, alt: "Intersection camera with all four approaches in view" },
];

export default function TmcPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/hero/tmc.webp", alt: "A traffic camera on its arm against a clear sky", position: "50% 45%" }}
        section="Platforms"
        sectionHref="/platforms"
        crumb="TMC"
        title="TMC, the Traffic Management Control System"
        lead={p.summary}
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      <section className="bg-navy py-16 text-white lg:py-24">
        <div className="wrap">
          <h2 className="t-h2 max-w-[22ch]">Every traffic camera in one workspace</h2>
          <div className="mx-auto mt-12 max-w-[70rem]">
            <BrowserFrame
              src="/media/products/tmc/card-analysis.webp"
              alt="A TMC analysis of a highway camera: the detected truck in frame, vehicle counts, speed, occupancy and density over time"
              width={1456}
              height={908}
              tone="navy"
              sizes="(min-width: 1280px) 1200px, 100vw"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="wall-title" className="bg-navy-2 py-16 text-white lg:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="wall-title" className="font-serif text-2xl font-bold sm:text-3xl">
              The live wall
            </h2>
          </div>
          <ul data-reveal="stagger" suppressHydrationWarning className="mt-8 grid max-w-[68rem] grid-cols-2 gap-1.5 md:grid-cols-3">
            {wall.map((c, i) => (
              <li key={c.src} style={{ ["--i" as string]: i }} className="zoom relative aspect-video overflow-hidden bg-black">
                <Image src={c.src} alt={c.alt} fill className="object-cover" sizes="(min-width: 1024px) 360px, (min-width: 768px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Inside the workspace: pick a feature, the screen changes */}
      <Section labelledBy="features-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="features-title" className="lg:col-span-6">
            What TMC does
          </H2>
          <Lead className="lg:col-span-6">Designed for the people who watch the network every day, and for the engineers who need numbers from the same cameras.</Lead>
        </div>
        <div className="mt-12">
          <ScreenTabs
            items={[
              { title: "Live monitoring", text: features[0].text, img: { src: "/media/products/tmc/camera-map.webp", alt: "The TMC camera map with connected cameras pinned across a metro area", w: 1456, h: 345 } },
              { title: "Scheduled recording", text: features[1].text, img: { src: "/media/products/tmc/record-manager.webp", alt: "The TMC recording manager with live camera previews and the list of recordings", w: 1740, h: 865 } },
              { title: "Volume, speed, occupancy", text: `${features[2].text} ${features[3].text} ${features[4].text}`, img: { src: "/media/products/tmc/results.webp", alt: "A TMC analysis result with a truck detected on a highway camera and volume, speed and occupancy beside it", w: 1719, h: 865 } },
              { title: "Alerts and reports", text: features[5].text, img: { src: "/media/products/tmc/analyses.webp", alt: "The TMC analyses list with each job, its camera and status", w: 1719, h: 865 } },
            ]}
          />
        </div>
      </Section>

      {/* Who uses it: a sentence that fills in as you read */}
      <section aria-labelledby="who-title" className="bg-mist py-20 text-ink [color-scheme:light] lg:py-32">
        <div className="wrap">
          <h2 id="who-title" className="text-lg font-semibold text-ink-2">
            Who uses TMC
          </h2>
          <Statement
            className="mt-6 max-w-[32ch] text-[2rem] leading-[1.2] sm:text-[2.75rem] lg:text-[3.25rem]"
            text="Traffic management centers, city transportation departments, and corridor and signal engineers. If you would rather we set it up and run it on your cameras, that is our traffic management service."
          />
          <TextLink href="/services/traffic-management" className="mt-10">
            Traffic management service
          </TextLink>
        </div>
      </section>

      <Section tone="mist" labelledBy="pfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="pfaq-title">Questions about TMC</H2>
          </div>
          <Accordion items={productFaqs["traffic-management"]} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="See your cameras in TMC" lead="We will walk through the live wall, recordings and analyses, and what it takes to connect your feeds." />
    </>
  );
}
