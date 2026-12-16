import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import { ClosingCta, Deliverables, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { ProgressTimeline } from "@/components/site/patterns";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("traffic-management");

export const metadata: Metadata = {
  title: "Traffic management solutions",
  description:
    "We set up and run the Traffic Management Control System on your camera network: live and recorded feeds, operations monitoring, automated counts and safety event review.",
  alternates: { canonical: s.href },
};

const wall = [
  { src: "/media/products/tmc/cam-shrewsbury.webp", w: 661, h: 326, alt: "A highway camera with a truck boxed by the detection model", span: "" },
  { src: "/media/products/tmc/cam-141.webp", w: 434, h: 229, alt: "A highway camera at night with headlights approaching", span: "" },
  { src: "/media/products/tmc/cam-lindbergh.webp", w: 360, h: 229, alt: "A highway camera at night with tail lights and headlights", span: "" },
  { src: "/media/products/turnflow/camera9-source.webp", w: 1920, h: 1080, alt: "An intersection camera with all four approaches in view", span: "" },
];

const setup = [
  {
    title: "Connect your cameras",
    text: "We add the intersection and corridor cameras you already operate. Each one appears on the camera map with its status, and in the live wall.",
    img: { src: "/media/products/tmc/camera-map.webp", w: 1456, h: 345, alt: "The TMC camera map with connected cameras pinned across a metro area", title: "TMC · Camera map" },
  },
  {
    title: "Record on a schedule or when something happens",
    text: "Recordings run on the schedule your studies need, or start on demand when an operator sees an incident. Each one is stored by camera and time.",
    img: { src: "/media/products/tmc/record-manager.webp", w: 1740, h: 865, alt: "The TMC recording manager with live camera previews and the list of recordings", title: "TMC · Recordings" },
  },
  {
    title: "Analyse any recording",
    text: "Run an analysis on a recording to get volume, speed, occupancy and density, with vehicles classified and the detections drawn on the video.",
    img: { src: "/media/products/tmc/analyses.webp", w: 1719, h: 865, alt: "The TMC analyses list, with each analysis job, its camera and its status", title: "TMC · Analyses" },
  },
];

const measures = [
  { name: "Volume", text: "Vehicles counted over any interval" },
  { name: "Speed", text: "Speed profile across the camera's view" },
  { name: "Occupancy", text: "How long each lane is occupied" },
  { name: "Density", text: "How many vehicles share the roadway" },
];

const faqs = [
  { q: "Which cameras can TMC use?", a: "The intersection and corridor cameras you already operate. We connect them with your IT team." },
  { q: "Can we record only the periods we need?", a: "Yes. Recordings run on a schedule for studies, or on demand when an operator sees an incident." },
  { q: "What does TMC measure?", a: "Volume, speed, occupancy and density from the footage, with vehicles classified." },
  { q: "Can our own staff run it?", a: "Yes. We can run TMC for you or train your operations team to run it themselves." },
];

export default function TrafficManagementPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/site/markings.webp", alt: "Fresh white lane markings on dark asphalt in daylight", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Traffic management"
        title="Traffic management solutions"
        lead="We set up and run the Traffic Management Control System on your camera network: every feed in one place, recordings kept, and footage turned into counts and safety events."
        cta={{ label: "See TMC in a demo", href: "/request-a-demo" }}
      />

      <section className="bg-navy py-16 text-white lg:py-20">
        <div className="wrap">
          <h2 className="t-h2 max-w-[22ch]">Every feed on one wall</h2>
          <ul className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {wall.map((c) => (
              <li key={c.src} className="relative aspect-video overflow-hidden bg-black">
                <Image src={c.src} alt={c.alt} fill className="object-cover" sizes="(min-width: 1024px) 310px, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* /HERO */}

      {/* Setup: a line fills as the three steps go by */}
      <Section labelledBy="setup-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="setup-title" className="lg:col-span-6">
            How we set it up
          </H2>
          <Lead className="lg:col-span-6">Three steps, done with your operations team. After that we can keep running it for you or train your staff to run it themselves.</Lead>
        </div>
        <ProgressTimeline
          className="mt-16"
          items={setup.map((st) => ({
            title: st.title,
            body: st.text,
            aside: (
              <div className="overflow-hidden border border-rule bg-white shadow-frame">
                <Image src={st.img.src} alt={st.img.alt} width={st.img.w} height={st.img.h} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" />
              </div>
            ),
          }))}
        />
      </Section>

      {/* Measures: four words in large type, the result beside them */}
      <section aria-labelledby="measures-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="measures-title" className="text-lg font-medium text-white/75">
              Four measures from every camera
            </h2>
            <dl className="mt-6">
              {measures.map((m, i) => (
                <div key={m.name} data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: `${i * 110}ms` }} className="group border-b border-white/15 py-5 first:border-t">
                  <dt className="font-serif text-[2.5rem] leading-none font-normal transition-colors duration-300 group-hover:text-orange sm:text-[3.25rem]">{m.name}</dt>
                  <dd className="mt-2 text-white/70">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal="clip-x" suppressHydrationWarning className="lg:col-span-7">
            <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full border border-white/10" />
          </div>
        </div>
      </section>

      <Section tone="mist" labelledBy="ops-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal="left" suppressHydrationWarning className="lg:col-span-6">
            <H2 id="ops-title">What your operations team gets</H2>
            <Ticks
              className="mt-8"
              items={[
                "A live camera wall and a camera map, with the status of each camera",
                "Recordings on a schedule for studies and on demand for incidents",
                "Turning movement counts and traffic studies from recorded footage",
                "Safety events flagged for review instead of found by chance",
              ]}
            />
            <Deliverables className="mt-8">{s.deliverables}</Deliverables>
          </div>
          <div data-reveal="right" suppressHydrationWarning style={{ ["--d" as string]: "150ms" }} className="bg-white p-7 lg:col-span-5 lg:col-start-8 lg:p-9">
            <h3 className="font-serif text-2xl font-normal">What we need from you</h3>
            <ol className="mt-6 border-t border-ink/20">
              {[
                "A list of the cameras you want connected and where they are",
                "Access to the feeds, agreed with your IT team",
                "The studies and periods you want recorded",
                "The people on your team who will use TMC day to day",
              ].map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-rule py-4 text-ink-2">
                  <span className="font-mono text-sm text-ink-3">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <TextLink href="/services/traffic-data-collection" className="mt-6">
              Need counts without a camera network?
            </TextLink>
          </div>
        </div>
      </Section>

      <Section labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Questions about traffic management</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="See your cameras in TMC" lead="Book a demo and we will walk through the live wall, recordings and analyses, and what it takes to connect your feeds." />
    </>
  );
}
