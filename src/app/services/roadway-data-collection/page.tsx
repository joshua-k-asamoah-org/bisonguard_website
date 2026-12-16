import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Link from "next/link";
import { PciScale, asphaltDistresses } from "@/components/site/figures";
import { DeskAndPhone, Desktop, real } from "@/components/site/devices";
import { OffsetSplit } from "@/components/site/patterns";
import { BrowserFrame, ClosingCta, Deliverables, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { AssetIcon } from "@/components/site/asset-icons";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("roadway-data-collection");

export const metadata: Metadata = {
  title: "Roadway data collection and engineering services",
  description:
    "Pavement condition surveys rated to ASTM D6433, roadway asset inventories with MUTCD sign codes, and smartphone data collection with RoadLogger.",
  alternates: { canonical: s.href },
};

const parts = [
  { id: "pavement", label: "Pavement condition surveys" },
  { id: "roadlogger", label: "RoadLogger mobile collection" },
  { id: "assets", label: "Asset extraction" },
];

const assetTypes = [
  { name: "Traffic signs", note: "MUTCD code, location, facing and visual condition" },
  { name: "Pavement markings", note: "Type and visible wear" },
  { name: "Signals and control cabinets", note: "Location at each intersection" },
  { name: "Guardrails", note: "Runs located along the segment" },
  { name: "Curb ramps", note: "Location at each crossing" },
  { name: "Sidewalks", note: "Presence along the segment" },
  { name: "Streetlights", note: "Location of each pole" },
  { name: "Storm drains", note: "Location of each inlet" },
];

const deliverables = [
  { what: "Pavement Condition Index by segment", from: "Pavement survey" },
  { what: "GIS-ready condition maps", from: "Pavement survey" },
  { what: "Distress imagery for every rated segment", from: "Pavement survey" },
  { what: "Network condition report", from: "Pavement survey" },
  { what: "Geolocated asset inventory with GIS layers", from: "Asset extraction" },
  { what: "A reference image for every asset", from: "Asset extraction" },
  { what: "Synchronized field recordings", from: "RoadLogger" },
  { what: "Mapped defect cases and an operations dashboard", from: "RoadLogger" },
];

const faqs = [
  { q: "How is pavement condition rated?", a: "Distress type, severity and extent are rated in line with ASTM D6433, and each segment gets a Pavement Condition Index from 0 to 100. An engineer reviews the ratings before delivery." },
  { q: "Do we need a survey vehicle?", a: "Not necessarily. We can drive the network with a mounted camera, or your crews can collect with RoadLogger on a smartphone during their routine drives." },
  { q: "Can you extract assets from imagery we already have?", a: "Yes. We can work from our own collection runs or from video and imagery you already hold." },
  { q: "How do we receive the results?", a: "As GIS-ready layers for your asset management system, with reference imagery for each asset and a network condition report. The same results can be opened in AdAMS." },
];

export default function RoadwayPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/hero/roadlogger.webp", alt: "Cracked asphalt running across a worn yellow lane marking", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Roadway data"
        title="Roadway data collection and engineering services"
        lead="Pavement rated to ASTM D6433, every sign and roadside asset on a map, and a phone your crews can drive with."
        cta={{ label: "Ask for a survey quote", href: "/contact" }}
      />

      <section className="bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Every detection checked before it is delivered</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">
              Survey video comes from a mounted camera or a crew&apos;s phone. Our models find the signs, assets and distresses in it, and a reviewer confirms each one in
              the annotation tool, as with the two signs labelled R3-7 and R8-3 here.
            </p>
          </div>
          <div className="lg:col-span-8">
            <DeskAndPhone shot={real.annotate} phoneAt="left" light sizes="(min-width: 1024px) 760px, 100vw" />
          </div>
        </div>
      </section>
      {/* /HERO */}

      <nav aria-label="On this page" className="sticky top-16 z-20 border-b border-rule bg-white/95 backdrop-blur [color-scheme:light]">
        <ul className="wrap flex gap-6 overflow-x-auto text-sm font-semibold whitespace-nowrap text-ink-2 sm:gap-10">
          {parts.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="inline-flex min-h-12 items-center hover:text-ink">
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Pavement */}
      <Section id="pavement" labelledBy="pavement-title" className="scroll-mt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <H2 id="pavement-title">Pavement condition surveys</H2>
            <Lead className="mt-5">
              Network-level condition data for maintenance planning and capital programming. We drive the network with a mounted camera, our models find and measure
              surface distress in the video, and every segment gets a Pavement Condition Index that an engineer reviews before delivery.
            </Lead>
            <Ticks
              className="mt-7"
              items={[
                "Cracking, potholes, patching and other surface distress detected automatically",
                "Distress type, severity and extent rated in line with ASTM D6433",
                "Segment-level PCI mapped in GIS",
                "Repeat surveys that show how each segment is ageing",
              ]}
            />
            <Deliverables className="mt-8">PCI by segment, GIS-ready condition maps, distress imagery and a network condition report.</Deliverables>
          </div>
          <div className="lg:col-span-6">
            <PciScale />
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-start">
          <BrowserFrame
            className="lg:col-span-8"
            src="/media/products/roadlogger/card.webp"
            alt="A defect case for a block crack: severity Level 4 after three inspection visits, with the progression analysis"
            width={1396}
            height={873}
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-ink">Asphalt distresses we rate</h3>
            <ol data-reveal="stagger" suppressHydrationWarning className="mt-4 border-t border-rule">
              {asphaltDistresses.map((d, i) => (
                <li key={d} style={{ ["--i" as string]: i }} className="flex gap-4 border-b border-rule py-3 text-[0.9375rem] text-ink-2">
                  <span className="w-5 font-mono text-ink-3">{i + 1}</span>
                  {d}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <figure className="mt-20">
          <BrowserFrame
            src="/media/iri-map-fargo.webp"
            alt="An AdAMS map of Fargo with surveyed road segments coloured by condition and the record for one segment open"
            width={1140}
            height={820}
            title="AdAMS · Road conditions, Fargo"
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="mx-auto max-w-4xl"
          />
        </figure>
      </Section>

      {/* RoadLogger: the screen pushed over a navy block */}
      <section id="roadlogger" aria-labelledby="rl-title" className="scroll-mt-32 bg-mist py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <OffsetSplit flip media={<Desktop shot={real.roc} sizes="(min-width: 1024px) 60vw, 100vw" />}>
            <H2 id="rl-title">RoadLogger mobile data collection</H2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/80">
              A standard smartphone becomes a roadway data collection instrument. Crews record geotagged video, GPS and motion data on the drives they already make, and
              each defect they report becomes a case in the Road Operation Center.
            </p>
            <Ticks
              tone="navy"
              className="mt-6"
              items={["Video, GPS, accelerometer and gyroscope from the phone", "Automatic cloud sync and shared project libraries", "Cases ranked by severity, with an action queue"]}
            />
            <TextLink href="/platforms/roadlogger" tone="navy" className="mt-6">
              How RoadLogger works
            </TextLink>
          </OffsetSplit>
        </div>
      </section>

      {/* Assets: the asset types arrive one after another */}
      <Section id="assets" labelledBy="assets-title" className="scroll-mt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="assets-title">Asset extraction</H2>
            <Lead className="mt-5">
              We pull roadway assets out of collected video and imagery and deliver a geolocated inventory. Each sign gets its MUTCD code, coordinates and a reference
              image, and a trained reviewer checks every detection.
            </Lead>
            <Deliverables className="mt-8">A geolocated asset inventory, reference imagery for every asset and GIS layers.</Deliverables>
          </div>
          <ul data-reveal="stagger" suppressHydrationWarning className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:col-span-7">
            {assetTypes.map((a, i) => (
              <li key={a.name} style={{ ["--i" as string]: i }} className="flex items-start gap-5 bg-white p-5">
                <AssetIcon name={a.name} className="shrink-0 text-ink" />
                <div>
                  <p className="font-serif text-lg font-bold text-ink">{a.name}</p>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{a.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="clip" suppressHydrationWarning className="mt-16">
          <div>
            <BrowserFrame
              src="/images/real/adams-assets-map-fargo.webp"
              alt="The AdAMS assets map of Fargo: every extracted asset pinned where it was found, with one sign record open"
              width={1293}
              height={714}
              title="AdAMS · Assets map, Fargo"
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="mx-auto max-w-5xl"
            />
          </div>
        </div>
      </Section>

      {/* What arrives: a plain list */}
      <Section tone="navy" labelledBy="out-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="out-title">What arrives at the end</H2>
            <p className="mt-6 text-white/70">
              Everything is also available in{" "}
              <Link href="/platforms/adams" className="ulink font-semibold text-white">
                AdAMS
              </Link>
              , where your team can open each segment, sign and case with the frame it came from.
            </p>
          </div>
          <ul data-reveal="stagger" suppressHydrationWarning className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {deliverables.map((d, i) => (
              <li key={d.what} style={{ ["--i" as string]: i }} className="flex gap-4 border-t border-white/15 py-5">
                <span className="mt-2 h-2 w-2 shrink-0 bg-orange" aria-hidden />
                <div>
                  <p className="font-semibold">{d.what}</p>
                  <p className="mt-1 text-sm text-white/60">{d.from}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="mist" labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Questions about roadway surveys</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Tell us about your network" lead="Send us the area, the asset types and the timeline. We will reply with a plan for the survey and a quote." />
    </>
  );
}
