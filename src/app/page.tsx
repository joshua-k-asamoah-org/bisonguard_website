import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/hero";
import { Reveal } from "@/components/motion";
import { PlatformTabs } from "@/components/site/platform-tabs";
import { PciScale, asphaltDistresses } from "@/components/site/figures";
import { Accordion } from "@/components/site/motion-bits";
import { BrowserFrame, ClosingCta, H2, Lead, Section, Shot, TextLink, Ticks } from "@/components/site/ui";
import { services } from "@/content/catalog";
import { clients } from "@/content/company";


const partners = [
  { name: "North Dakota State University", src: "/ndsu.png", w: 1900, h: 900 },
  { name: "North Dakota Department of Transportation", src: "/nddot.jpg", w: 350, h: 102 },
  { name: "U.S. National Science Foundation", src: "/usnsf.jpg", w: 1200, h: 630 },
  { name: "Sustein", src: "/sustein.png", w: 391, h: 133 },
  { name: "Farms", src: "/farms.avif", w: 196, h: 90 },
];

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

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services */}
      <Section tone="mist" labelledBy="services-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="services-title">Four services, from the field to the engineering report</H2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <article className="group">
                <Link href={s.href} className="block overflow-hidden border border-rule bg-white" tabIndex={-1} aria-hidden>
                  <Image
                    src={s.image.src}
                    alt=""
                    width={s.image.width}
                    height={s.image.height}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </Link>
                <h3 className="mt-6 text-[1.375rem] leading-snug font-semibold tracking-[-0.01em] text-ink">
                  <Link href={s.href} className="underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-ink-2 sm:text-base">{s.summary}</p>
                <Ticks items={s.covers} className="mt-5" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How a project runs */}
      <Section tone="navy" labelledBy="steps-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="steps-title">How a project runs, in four steps</H2>
          <TextLink href="/approach" tone="navy">
            Our approach
          </TextLink>
        </div>
        <ol className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06}>
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-white/10 bg-navy-2">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  width={s.image.width}
                  height={s.image.height}
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw"
                  className={s.phone ? "h-[92%] w-auto translate-y-[18%] object-contain" : "h-full w-full object-cover object-left-top"}
                />
              </div>
              <p className="mt-5 font-mono text-sm text-orange">0{i + 1}</p>
              <h3 className="mt-1 text-[1.1875rem] font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Platforms */}
      <Section tone="white" labelledBy="platforms-title">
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

      {/* Pavement condition, with the standard */}
      <Section tone="mist" labelledBy="pci-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <H2 id="pci-title">Pavement condition, rated the way your engineers rate it</H2>
            <Lead className="mt-6">
              Our models find and measure surface distress in roadway video. Type, severity and extent are rated in line with ASTM D6433, and every
              segment gets a Pavement Condition Index that an engineer reviews before delivery.
            </Lead>
            <PciScale className="mt-10" />
          </div>
          <div className="lg:col-span-7">
            <Shot
              src="/media/products/adams/crack-detect.webp"
              alt="A rural two-lane road seen from the survey vehicle, with cracking in the travel lane outlined by the detection model"
              width={1320}
              height={760}
              className="border border-rule bg-white"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-semibold text-ink">Distresses we rate</h3>
                <Ticks items={asphaltDistresses} className="mt-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-ink">What you receive</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
                  PCI by segment, GIS-ready condition maps, distress imagery and a network condition report. Repeat surveys show how each segment
                  changes over time.
                </p>
                <TextLink href="/services/roadway-data-collection" className="mt-4">
                  Pavement condition surveys
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Who we serve */}
      <Section tone="white" labelledBy="clients-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <H2 id="clients-title">Serving public agencies and the firms that support them</H2>
            <TextLink href="/who-we-serve" className="mt-8">
              Who we serve
            </TextLink>
          </div>
          <ul className="border-t border-rule lg:col-span-8">
            {clients.map((c) => (
              <li key={c.name} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <h3 className="text-[1.125rem] font-semibold text-ink">{c.name}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-2 sm:text-base">{c.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What people say, and who we work with */}
      <Section tone="mist" labelledBy="voice-title">
        <h2 id="voice-title" className="sr-only">
          What our partners say
        </h2>
        <figure className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden lg:col-span-4">
            <Image src="/media/site/elijah.webp" alt="Elijah Kofi Osei" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-top" />
          </div>
          <div className="lg:col-span-8">
            <blockquote className="font-serif text-[1.625rem] leading-[1.35] text-ink sm:text-[2rem]">
              &ldquo;The quality of research and technological innovation from InfiniCity Labs consistently exceeds expectations. Their asset management solutions
              have set new standards for infrastructure monitoring and maintenance optimization.&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-l-2 border-orange pl-4">
              <span className="block text-lg font-semibold text-ink">Elijah Kofi Osei</span>
              <span className="block text-base text-ink-2">The Greyspaces Ltd.</span>
            </figcaption>
          </div>
        </figure>

        <div className="mt-24 border-t border-ink/15 pt-12">
          <h3 className="max-w-[40rem] text-xl font-semibold text-ink">We work with universities, government agencies and research organizations</h3>
          <ul className="mt-10 grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li key={p.name} className="flex h-32 items-center justify-center bg-white px-6">
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} className="max-h-16 w-auto max-w-full object-contain" sizes="12rem" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Who we are, with a real screen of the work */}
      <Section tone="white" labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <H2 id="intro-title">We turn field data into maintenance and operations decisions you can defend</H2>
            <Lead className="mt-7">
              InfiniCity Labs provides automated data collection, AI-driven analysis and engineering consulting to transportation agencies and municipalities.
              Pavement surveys, asset inventories, traffic studies and safety assessments arrive with the imagery and the method behind every number.
            </Lead>
            <TextLink href="/about" className="mt-8">
              About InfiniCity Labs
            </TextLink>
          </div>
          <BrowserFrame
            className="lg:col-span-7"
            src="/images/real/road-operation-center.webp"
            alt="The Road Operation Center: active defect cases on a map of Fargo, an action queue and a severity chart"
            width={1293}
            height={727}
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>
      </Section>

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
