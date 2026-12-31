import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import { DeskAndPhone, real } from "@/components/site/devices";
import { ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { AssetIcon } from "@/components/site/asset-icons";
import { FaqJsonLd } from "@/components/faq";
import { ServiceJsonLd } from "@/components/json-ld";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("roadway-data-collection");

export const metadata: Metadata = {
  title: "Roadway and pavement data collection",
  description:
    "Pavement condition surveys and roadway asset inventories from routine drives. Computer vision finds distress, scores each segment and catalogs signs.",
  alternates: { canonical: s.href },
};

const img = {
  signs: {
    src: "/media/services/roadway/sign-detection.webp",
    width: 2000,
    height: 1031,
    alt: "A survey frame at an intersection with a railroad crossing sign, a yield sign and a two-way arrow sign boxed and labeled by the detection model",
  },
  map: {
    src: "/media/services/roadway/assets-map.webp",
    width: 1656,
    height: 972,
    alt: "An assets map with sign markers along the surveyed streets and the record for a W10-1 sign open, with its photo, code and coordinates",
  },
  pothole: {
    src: "/media/services/roadway/pothole-urban.webp",
    width: 1600,
    height: 850,
    alt: "A survey frame on a city street with a pothole in the road surface boxed by the detection model",
  },
  cracking: {
    src: "/media/services/roadway/cracking-rural.webp",
    width: 1600,
    height: 895,
    alt: "Two longitudinal cracks detected and boxed on a rural highway",
  },
};

const steps = [
  {
    title: "Capture",
    text: "Record the network on routine drives with RoadLogger on a smartphone, or with the camera setup suited to the project. Video, location and motion data are captured together.",
  },
  {
    title: "Detect",
    text: "AI models scan every frame for pavement distress and roadside assets, tagging each finding with its type, location and a reference image.",
  },
  {
    title: "Map",
    text: "Findings are placed on an interactive map, ready to filter, share with your team and turn into work orders.",
  },
];

const bands = [
  { name: "Very poor", color: "#c0392b" },
  { name: "Poor", color: "#e08a2c" },
  { name: "Fair", color: "#e6c145" },
  { name: "Good", color: "#8fb04a" },
  { name: "Very good", color: "#3f7d3a" },
];

/** `icon` is the drawing's name in AssetIcon; `name` is what the page shows. */
const assetTypes = [
  { icon: "Traffic signs", name: "Traffic signs", note: "Sign type, location, facing and visible condition" },
  { icon: "Pavement markings", name: "Pavement markings", note: "Type and visible wear" },
  { icon: "Signals and control cabinets", name: "Signals and cabinets", note: "Location at each intersection" },
  { icon: "Guardrails", name: "Guardrails and barriers", note: "Runs located along each segment" },
  { icon: "Curb ramps", name: "Curb ramps", note: "Location at each crossing" },
  { icon: "Sidewalks", name: "Sidewalks", note: "Presence along each segment" },
  { icon: "Streetlights", name: "Streetlights", note: "Location of each pole" },
  { icon: "Storm drains", name: "Drainage inlets", note: "Location of each inlet" },
];

const faqs = [
  { q: "How is pavement condition rated?", a: "Detected distress is rolled up into a condition score for every road segment. Scores can follow the rating index your agency already uses, such as the Pavement Condition Index, and an engineer reviews them before delivery." },
  { q: "Do we need a survey vehicle?", a: "Not necessarily. We can drive the network with a mounted camera, or your crews can collect with RoadLogger on a smartphone during their routine drives." },
  { q: "Can you extract assets from imagery we already have?", a: "Yes. We can work from our own collection runs or from video and imagery you already hold." },
  { q: "How do we receive the results?", a: "As GIS-ready layers for your asset management system, with reference imagery for each asset and a network condition report. The same results can be opened in AdAMS." },
];

export default function RoadwayPage() {
  return (
    <>
      <ServiceJsonLd service={s} />
      <FaqJsonLd items={faqs} />
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/hero/roadway-survey.webp", alt: "A surveyor in a high-visibility vest setting up an instrument behind a survey vehicle on a highway shoulder", position: "50% 45%" }}
        section="Services"
        sectionHref="/services"
        crumb="Roadway data"
        title="Roadway data collection and engineering services"
        lead="Pavement condition scored segment by segment, every sign and roadside asset on a map, and a phone your crews can drive with."
        cta={{ label: "Ask for a survey quote", href: "/contact" }}
      />

      {/* /HERO */}

      {/* What the service is, and the three steps */}
      <Section labelledBy="intro-title">
        <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">Roadway data collection and engineering services</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <H2 id="intro-title" className="lg:col-span-6">
            Know your road assets and their conditions
          </H2>
          <Lead className="lg:col-span-6">
            Collect and process roadway data as often as your drives happen, not once a year. Capture is flexible: RoadLogger turns a smartphone into a survey tool, and
            our AI works with the camera setup that best fits each network and project. Deep learning models then detect pavement distress, rate surface condition and
            catalog signs, markings and other roadside assets. The result is an up-to-date, objective, AI-generated picture of your roads, ready to guide maintenance
            planning and investment.
          </Lead>
        </div>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <li style={{ ["--i" as string]: 0 }}>
            <div className="flex aspect-[16/10] items-center">
              <DeskAndPhone shot={real.annotate} phoneAt="left" light sizes="(min-width: 768px) 30vw, 100vw" className="w-full" />
            </div>
            <StepText n={1} {...steps[0]} />
          </li>
          <li style={{ ["--i" as string]: 1 }}>
            <div className="relative aspect-[16/10] overflow-hidden border border-rule">
              <Image src={img.signs.src} alt={img.signs.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-[78%_50%]" />
            </div>
            <StepText n={2} {...steps[1]} />
          </li>
          <li style={{ ["--i" as string]: 2 }}>
            <div className="relative aspect-[16/10] overflow-hidden border border-rule">
              <Image src={img.map.src} alt={img.map.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-right" />
            </div>
            <StepText n={3} {...steps[2]} />
          </li>
        </ol>
      </Section>

      {/* Pavement distress detection */}
      <Section tone="mist" labelledBy="distress-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <H2 id="distress-title" className="lg:col-span-5">
            Pavement distress detection
          </H2>
          <Lead className="lg:col-span-6 lg:col-start-7">
            Our models identify common surface distresses, including cracking, potholes, patching and surface wear, on city streets and rural highways alike. Each
            detection carries its type, location and an image, so crews know what they will find before they arrive.
          </Lead>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <figure data-reveal="up" suppressHydrationWarning>
            <div className="relative aspect-[16/9] overflow-hidden border border-rule">
              <Image src={img.pothole.src} alt={img.pothole.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-ink-3">Pothole detected on an urban street</figcaption>
          </figure>
          <figure data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "120ms" }}>
            <div className="relative aspect-[16/9] overflow-hidden border border-rule">
              <Image src={img.cracking.src} alt={img.cracking.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-ink-3">Longitudinal cracking detected on a rural highway</figcaption>
          </figure>
        </div>
      </Section>

      {/* Pavement condition assessment */}
      <Section labelledBy="condition-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="condition-title">Pavement condition assessment</H2>
            <Lead className="mt-5">
              Detected distress is rolled up into a condition score for every road segment. Scores can follow the rating index your agency already uses, so results
              fit existing pavement management practice, and repeat surveys show how each segment changes over time.
            </Lead>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <figcaption className="flex items-baseline justify-between text-base font-medium text-ink">
              <span>Segment condition score</span>
              <span className="font-normal text-ink-3">0 to 100</span>
            </figcaption>
            <ol className="mt-4 grid grid-cols-5 gap-0.5">
              {bands.map((b) => (
                <li key={b.name}>
                  <span aria-hidden className="block h-3.5" style={{ background: b.color }} />
                  <span className="mt-2 block text-center text-xs text-ink-2 sm:text-sm">{b.name}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-ink-3">Illustrative scale. Bands and thresholds follow the index used in each market.</p>
          </figure>
        </div>
      </Section>

      {/* Asset extraction and inventory */}
      <Section tone="mist" labelledBy="assets-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <H2 id="assets-title" className="lg:col-span-5">
            Asset extraction and inventory
          </H2>
          <Lead className="lg:col-span-6 lg:col-start-7">
            Computer vision extracts roadside assets from collected video and builds a geolocated inventory automatically. It records each asset and its condition,
            along with its type, coordinates, and a reference image, and codes signs to the standard used in your region.
          </Lead>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div data-reveal="up" suppressHydrationWarning className="relative aspect-[1656/972] overflow-hidden border border-rule bg-white lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]">
            <Image src={img.map.src} alt={img.map.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-right" />
          </div>
          <ul data-reveal="stagger" suppressHydrationWarning className="grid grid-cols-1 gap-px border border-rule bg-rule sm:auto-rows-fr sm:grid-cols-2 lg:col-span-5">
            {assetTypes.map((a, i) => (
              <li key={a.name} style={{ ["--i" as string]: i }} className="flex items-center gap-4 bg-white px-5 py-5">
                <AssetIcon name={a.icon} className="shrink-0 text-ink" />
                <div>
                  <p className="text-base leading-snug font-semibold text-ink">{a.name}</p>
                  <p className="mt-1 text-sm leading-snug text-ink-2">{a.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What you receive */}
      <Section labelledBy="receive-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <H2 id="receive-title" className="lg:col-span-5">
            What you receive
          </H2>
          <Lead className="lg:col-span-6 lg:col-start-7">
            Geolocated asset inventories, segment-level condition scores, reference imagery and GIS-ready layers, delivered through the AdAMS platform or in the formats
            your team already works with.
          </Lead>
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

function StepText({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <>
      <h3 className="mt-6 flex items-baseline gap-3 font-serif text-xl font-bold text-ink">
        <span className="font-mono text-xs font-normal text-orange-btn">0{n}</span>
        {title}
      </h3>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{text}</p>
    </>
  );
}
