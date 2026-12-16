import Image from "next/image";
import Hero from "@/components/home/hero";
import { PlatformTabs } from "@/components/site/platform-tabs";
import { DeskAndPhone, Phone, real } from "@/components/site/devices";
import { PciScale, asphaltDistresses } from "@/components/site/figures";
import { Accordion } from "@/components/site/motion-bits";
import { ExpandPanels, HoverList, QuoteSpotlight, ScrollZoom, StatBand, Statement, StickyStory, Ticker } from "@/components/site/patterns";
import { ClosingCta, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { services } from "@/content/catalog";
import { clients } from "@/content/company";



const faqs = [
  {
    q: "What data do you collect?",
    a: "Pavement condition and surface distress, roadway assets such as signs, markings, signals, guardrails, curb ramps, sidewalks, streetlights and storm drains, and traffic data: turning movement counts, vehicle classes, pedestrian and bicycle volumes, speed, travel time, delay and queues.",
  },
  {
    q: "Do we need a special survey vehicle?",
    a: "No. We can drive the network with a mounted camera, or your crews can collect with RoadLogger on an ordinary smartphone during the drives they already make.",
  },
  {
    q: "Can you use the traffic cameras we already have?",
    a: "Yes. We count from existing agency cameras where the view covers the approaches you need. Where it does not, we put up temporary cameras for the study period.",
  },
  {
    q: "How do you check what the AI produces?",
    a: "Every result is reviewed before delivery. Trained reviewers check each detection and engineers review ratings and counts. Anything that cannot be confirmed is corrected or left out.",
  },
  {
    q: "Which standards do you follow?",
    a: "Pavement distress is rated in line with ASTM D6433 to produce a Pavement Condition Index. Signs are coded to the MUTCD. Vehicles are classified with the FHWA 13-category scheme.",
  },
  {
    q: "What do we receive at the end?",
    a: "Depending on the service: PCI by segment, condition maps, asset inventories with reference imagery, count summaries, annotated video, technical memoranda and reports. Spatial data comes as GIS-ready layers for the systems you already use.",
  },
  {
    q: "Can our staff use the platforms themselves?",
    a: "Yes. AdAMS, TMC, RoadLogger and Turnflow are available to agencies that want to run studies and manage their network in-house. We can also run them for you.",
  },
  {
    q: "Where are you based?",
    a: "In Fargo, North Dakota. The company spun out of the SMART Lab at North Dakota State University. Our office hours are Monday to Friday, 8:00 AM to 5:00 PM Central.",
  },
];

const steps = [
  {
    title: "Project scoping",
    text: "We confirm the network, assets, study periods and objectives with your team.",
    image: {
      src: "/media/iri-map-fargo.webp",
      alt: "A map of Fargo with surveyed road segments coloured by condition and a segment record open",
      width: 1140,
      height: 820,
    },
  },
  {
    title: "Field data collection",
    text: "Vehicle-mounted cameras, phones running RoadLogger or your existing agency cameras capture the data.",
    image: {
      src: "/images/real/roadlogger-phone-giffard.webp",
      alt: "RoadLogger on a phone showing a recorded road frame and its GPS trace",
      width: 322,
      height: 700,
    },
    phone: true,
  },
  {
    title: "AI processing and quality review",
    text: "Computer vision extracts distresses, assets, counts and conflicts. Engineers validate every result.",
    image: {
      src: "/images/real/adams-annotate-r3-7-r8-3.webp",
      alt: "AdAMS Annotate with two signs on a tree-lined street labelled R3-7 and R8-3 by a reviewer",
      width: 1285,
      height: 727,
    },
  },
  {
    title: "Analysis and delivery",
    text: "Condition ratings, inventories, studies and recommendations, in reports and GIS-ready formats.",
    image: {
      src: "/media/products/adams/dashboard.webp",
      alt: "The AdAMS dashboard with project totals, a map of recent activity and the condition breakdown",
      width: 1709,
      height: 693,
    },
  },
];

const ticker = [
  "Pavement Condition Index",
  "ASTM D6433",
  "MUTCD sign codes",
  "FHWA 13-category classification",
  "Turning movement counts",
  "Guardrails",
  "Curb ramps",
  "Streetlights",
  "Storm drains",
  "AdAMS",
  "TMC",
  "RoadLogger",
  "Turnflow",
];

const clientPanels = [
  { slug: "state-dots", img: { src: "/media/products/adams/crack-detect.webp", alt: "A rural two-lane road from a survey vehicle, with cracks boxed by the detection model" } },
  { slug: "local-agencies", img: { src: "/media/products/adams/hero-stop.webp", alt: "A downtown street from a survey vehicle, with a stop sign detected ahead" } },
  { slug: "mpos", img: { src: "/media/products/turnflow/camera9-source.webp", alt: "An intersection seen from a high traffic camera" } },
  { slug: "engineering-firms", img: { src: "/media/products/turnflow/zones.webp", alt: "Zones drawn on the approaches of an intersection camera for a count" } },
];

function StepShot({ i }: { i: number }) {
  const st = steps[i];
  if (st.phone) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-navy-2 py-8">
        <Phone className="w-[12rem] lg:w-[13.5rem]" />
      </div>
    );
  }
  return (
    <div className="w-full overflow-hidden border border-white/10 bg-navy-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
      <Image src={st.image.src} alt={st.image.alt} width={st.image.width} height={st.image.height} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <Ticker items={ticker} tone="orange" seconds={70} />

      {/* Services: large rows, the screenshot follows the pointer */}
      <Section labelledBy="services-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="services-title">Four services, from the field to the engineering report</H2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <HoverList
          className="mt-14"
          rows={services.map((s) => ({
            title: s.name,
            text: s.summary,
            href: s.href,
            meta: s.covers.join(" · "),
            img: { src: s.image.src, alt: s.image.alt, w: s.image.width, h: s.image.height },
          }))}
        />
      </Section>

      {/* How a project runs: the picture stays put while the steps go by */}
      <section aria-labelledby="steps-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <H2 id="steps-title">How a project runs, in four steps</H2>
            <TextLink href="/approach" tone="navy">
              Our approach
            </TextLink>
          </div>
          <StickyStory
            tone="navy"
            className="mt-10 lg:mt-4"
            steps={steps.map((st, i) => ({ title: st.title, text: st.text, media: <StepShot i={i} /> }))}
          />
        </div>
      </section>

      {/* Figures from the standards we work to */}
      <section aria-labelledby="figures-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <H2 id="figures-title" className="max-w-[26ch]">
            The standards behind every number we deliver
          </H2>
          <StatBand
            tone="white"
            className="mt-14"
            stats={[
              { value: "12", label: "Movements counted at a four-leg intersection" },
              { value: "15", label: "Minutes in each count interval" },
              { value: "13", label: "FHWA vehicle classes" },
              { value: "32", label: "Conflict points where vehicle paths meet" },
              { value: "7", label: "Pavement condition bands under ASTM D6433" },
            ]}
          />
        </div>
      </section>

      {/* Platforms */}
      <Section tone="mist" labelledBy="platforms-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="platforms-title" className="lg:col-span-7">
            The platforms behind the work, available to your agency
          </H2>
          <Lead className="lg:col-span-5">
            The same software that powers our services is available to agencies that want to run studies and manage their network in-house.
          </Lead>
        </div>
        <div className="mt-12">
          <PlatformTabs />
        </div>
      </Section>

      {/* Pavement condition: the survey frame grows to the page width */}
      <section aria-labelledby="pci-title" className="bg-white pt-20 pb-20 text-ink [color-scheme:light] lg:pt-28 lg:pb-28">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="pci-title" className="lg:col-span-7">
            Pavement condition, rated the way your engineers rate it
          </H2>
          <Lead className="lg:col-span-5">
            Our models find and measure surface distress in roadway video. Type, severity and extent are rated in line with ASTM D6433, and every segment gets a Pavement
            Condition Index that an engineer reviews before delivery.
          </Lead>
        </div>
        <ScrollZoom className="mx-auto mt-14 max-w-[82.5rem]">
          <Image
            src="/media/products/adams/crack-detect.webp"
            alt="A rural two-lane road seen from the survey vehicle, with cracking in the travel lane outlined by the detection model"
            width={1320}
            height={760}
            sizes="(min-width: 1320px) 1320px, 100vw"
            className="block h-auto w-full"
          />
        </ScrollZoom>
        <div className="wrap mt-16 grid gap-12 lg:grid-cols-12">
          <PciScale className="lg:col-span-5" />
          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-base font-semibold text-ink">Distresses we rate</h3>
            <Ticks items={asphaltDistresses} className="mt-4" />
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-base font-semibold text-ink">What you receive</h3>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
              PCI by segment, GIS-ready condition maps, distress imagery and a network condition report. Repeat surveys show how each segment changes over time.
            </p>
            <TextLink href="/services/roadway-data-collection" className="mt-4">
              Pavement condition surveys
            </TextLink>
          </div>
        </div>
      </section>

      {/* Who we serve: panels that open under the pointer */}
      <Section tone="mist" labelledBy="clients-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="clients-title">Serving public agencies and the firms that support them</H2>
          <TextLink href="/who-we-serve">Who we serve</TextLink>
        </div>
        <ExpandPanels
          className="mt-12"
          panels={clients.map((c) => ({
            title: c.name,
            text: c.line,
            href: `/who-we-serve#${c.slug}`,
            img: clientPanels.find((p) => p.slug === c.slug)!.img,
          }))}
        />
      </Section>

      <QuoteSpotlight
        quote="The quality of research and technological innovation from InfiniCity Labs consistently exceeds expectations. Their asset management solutions have set new standards for infrastructure monitoring and maintenance optimization."
        name="Elijah Kofi Osei"
        org="The Greyspaces Ltd."
        photo={{ src: "/media/site/elijah.webp", alt: "Elijah Kofi Osei" }}
      />

      {/* Who we are: a statement that fills in as it is read, then the real screen */}
      <section aria-labelledby="intro-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-32">
        <div className="wrap">
          <h2 id="intro-title" className="sr-only">
            Who we are
          </h2>
          <Statement
            className="max-w-[30ch] text-[2rem] leading-[1.2] sm:text-[2.75rem] lg:text-[3.5rem]"
            text="We turn field data into maintenance and operations decisions you can defend. A crew's phone reports a defect, and it lands on the Road Operation Center map as a case."
          />
          <TextLink href="/about" className="mt-10">
            About InfiniCity Labs
          </TextLink>
          <div className="mt-16 bg-navy px-5 pt-8 pb-6 sm:px-10 sm:pt-12 lg:px-14 lg:pt-14 lg:pb-10">
            <DeskAndPhone shot={real.roc} phoneAt="right" className="mx-auto max-w-[66rem]" />
          </div>
        </div>
      </section>

      {/* Questions */}
      <Section tone="mist" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="faq-title">Questions agencies ask us</H2>
            <TextLink href="/faq" className="mt-8">
              More questions
            </TextLink>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
