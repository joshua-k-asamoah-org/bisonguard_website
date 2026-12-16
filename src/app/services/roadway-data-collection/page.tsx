import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { PciScale, asphaltDistresses, pciBands } from "@/components/site/figures";
import { BrowserFrame, Button, ClosingCta, Deliverables, H2, Lead, Section, Shot, TextLink, Ticks } from "@/components/site/ui";
import { getService } from "@/content/catalog";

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

const outputs = [
  { part: "Pavement", items: "PCI by segment, GIS-ready condition maps, distress imagery, network condition report" },
  { part: "RoadLogger", items: "Synchronized field recordings, mapped defect cases, an operations dashboard for your team" },
  { part: "Assets", items: "Geolocated asset inventory, a reference image for every asset, GIS layers for your asset system" },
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
      <section className="bg-paper pt-12 text-ink [color-scheme:light] lg:pt-16">
        <div className="wrap text-center">
          <p className="text-ink-2">
            <Link href="/services" className="underline decoration-orange decoration-2 underline-offset-4">
              Services
            </Link>
          </p>
          <h1 className="t-h1 mx-auto mt-5 max-w-[20ch]">Roadway data collection and engineering services</h1>
          <p className="mx-auto mt-6 max-w-[42rem] text-[1.0625rem] leading-relaxed text-ink-2 sm:text-lg">
            Pavement rated to ASTM D6433, every sign and roadside asset on a map, and a phone your crews can drive with.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact">Ask for a survey quote</Button>
            <Button href="/platforms/adams" kind="outline-dark">
              See AdAMS
            </Button>
          </div>
        </div>
        <div className="wrap mt-10 lg:mt-14">
          <div className="relative overflow-hidden">
            <Image
              src="/media/products/adams/crack-detect.webp"
              alt="A rural two-lane road from the survey vehicle, with cracks in the lane boxed by the detection model"
              width={1320}
              height={760}
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="block aspect-[16/7] h-auto w-full object-cover object-[center_78%]"
            />
            <div className="absolute inset-x-0 bottom-0 flex h-2.5" aria-hidden>
              {[...pciBands].reverse().map((b) => (
                <span key={b.name} style={{ background: b.color, width: `${b.to - b.from + 1}%` }} />
              ))}
            </div>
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
            <ol className="mt-4 border-t border-rule">
              {asphaltDistresses.map((d, i) => (
                <li key={d} className="flex gap-4 border-b border-rule py-3 text-[0.9375rem] text-ink-2">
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

      {/* RoadLogger */}
      <Section id="roadlogger" tone="mist" labelledBy="rl-title" className="scroll-mt-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="flex items-end justify-center gap-5 lg:order-2 lg:col-span-5">
            <Image
              src="/images/real/roadlogger-phone-giffard.webp"
              alt="RoadLogger on a phone: recording 1 of 6 on the Giffard to Downtown route, with the road frame and a GPS trace"
              width={322}
              height={700}
              className="h-auto w-[44%] max-w-[15rem]"
              sizes="(min-width: 1024px) 15rem, 44vw"
            />
            <Image
              src="/media/products/roadlogger/visit-1.webp"
              alt="A RoadLogger field photo of cracked concrete beside a painted curb"
              width={720}
              height={1280}
              className="h-auto w-[40%] max-w-[13rem] border border-rule"
              sizes="(min-width: 1024px) 13rem, 40vw"
            />
          </div>
          <div className="lg:col-span-7">
            <H2 id="rl-title">RoadLogger mobile data collection</H2>
            <Lead className="mt-5">
              RoadLogger turns a standard smartphone into a roadway data collection instrument, so you do not need a survey vehicle. Inspectors and maintenance crews
              record geotagged video, GPS and motion data on the drives they already make. Recordings sync to the cloud, and each defect they report becomes a case in
              the Road Operation Center.
            </Lead>
            <Ticks
              className="mt-7"
              items={[
                "Video, GPS, accelerometer and gyroscope from the phone",
                "Pavement defects, damaged assets and debris reported from the field",
                "Automatic cloud sync and shared project libraries",
                "Cases ranked by severity, with an action queue for supervisors",
              ]}
            />
            <Deliverables className="mt-8">Synchronized field recordings, mapped defect cases and an operations dashboard for your team.</Deliverables>
            <TextLink href="/platforms/roadlogger" className="mt-5">
              How RoadLogger works
            </TextLink>
          </div>
        </div>
        <BrowserFrame
          className="mt-20"
          src="/images/real/road-operation-center.webp"
          alt="The Road Operation Center dashboard: a map of active defect cases, the action queue and a severity breakdown"
          width={1293}
          height={727}
          title="Road Operation Center · Dashboard"
          sizes="(min-width: 1024px) 80vw, 100vw"
        />
      </Section>

      {/* Assets */}
      <Section id="assets" labelledBy="assets-title" className="scroll-mt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="assets-title">Asset extraction</H2>
            <Lead className="mt-5">
              We pull roadway assets out of collected video and imagery and deliver a geolocated inventory. Computer vision detects and classifies each asset, gives
              signs their MUTCD code and records coordinates and a reference image. A trained reviewer checks every detection before delivery.
            </Lead>
            <Ticks
              className="mt-7"
              items={[
                "Sign inventories with MUTCD codes, locations and visual condition",
                "GIS-ready exports for the asset management system you already use",
                "Extraction from our own runs or from imagery you already have",
              ]}
            />
            <Deliverables className="mt-8">A geolocated asset inventory, reference imagery for every asset and GIS layers.</Deliverables>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold text-ink">Assets we inventory</h3>
            <dl className="mt-4 grid border-t border-rule sm:grid-cols-2 sm:gap-x-10">
              {assetTypes.map((a) => (
                <div key={a.name} className="border-b border-rule py-4">
                  <dt className="font-semibold text-ink">{a.name}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-ink-2">{a.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <Shot
              src="/media/products/adams/sign-detect.webp"
              alt="A survey frame on a downtown street, with a stop sign detected and labelled by the model"
              width={1621}
              height={560}
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.08}>
            <Shot
              src="/media/sign-card-r7-1.webp"
              alt="The record for one sign: MUTCD R7-1, track 23, the frame it was found in and its latitude and longitude"
              width={480}
              height={374}
              sizes="(min-width: 1024px) 30vw, 100vw"
              imgClassName="border border-rule"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="navy" labelledBy="out-title">
        <H2 id="out-title">What arrives at the end</H2>
        <dl className="mt-12 border-t border-white/15">
          {outputs.map((o) => (
            <div key={o.part} className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <dt className="font-serif text-xl font-bold">{o.part}</dt>
              <dd className="text-[1.0625rem] leading-relaxed text-white/75">{o.items}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-[44rem] text-white/70">
          Everything is also available in{" "}
          <Link href="/platforms/adams" className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4">
            AdAMS
          </Link>
          , where your team can open each segment, sign and case with the frame it came from.
        </p>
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
