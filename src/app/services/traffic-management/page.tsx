import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { BrowserFrame, Button, ClosingCta, Deliverables, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { getService } from "@/content/catalog";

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
  { src: "/media/products/tmc/cam-109.webp", w: 259, h: 101, alt: "A daytime highway camera looking down a divided road", span: "" },
  { src: "/media/products/tmc/cam-jefferson.webp", w: 259, h: 101, alt: "A daytime camera above a multi-lane road with a few vehicles", span: "" },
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
      <section className="relative bg-paper text-ink [color-scheme:light]">
        <ul className="grid grid-cols-2 gap-1 bg-navy md:grid-cols-3">
          {wall.map((c, i) => (
            <li key={c.src} className="relative aspect-video overflow-hidden bg-black">
              <Image src={c.src} alt={c.alt} fill priority={i < 3} className="object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
            </li>
          ))}
        </ul>
        <div className="wrap relative">
          <div className="relative z-10 -mt-24 max-w-[38rem] bg-white p-8 shadow-frame sm:p-10 md:-mt-40 lg:-mt-56">
            <p className="text-ink-2">
              <Link href="/services" className="underline decoration-orange decoration-2 underline-offset-4">
                Services
              </Link>
            </p>
            <h1 className="t-h1 mt-4">Traffic management solutions</h1>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">
              We set up and run the Traffic Management Control System on your camera network: every feed in one place, recordings kept, and footage turned into counts
              and safety events.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/request-a-demo">See TMC in a demo</Button>
              <Button href="/platforms/tmc" kind="outline-dark">
                About the platform
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* /HERO */}

      <Section labelledBy="setup-title">
        <H2 id="setup-title">How we set it up</H2>
        <Lead className="mt-5">Three steps, done with your operations team. After that we can keep running it for you or train your staff to run it themselves.</Lead>
        <ol className="mt-16 space-y-20 lg:space-y-28">
          {setup.map((st, i) => (
            <Reveal as="li" key={st.title}>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-serif text-5xl font-bold text-orange">{i + 1}</span>
                  <h3 className="mt-4 text-[1.375rem] leading-snug font-semibold">{st.title}</h3>
                  <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">{st.text}</p>
                </div>
                <BrowserFrame
                  className="lg:col-span-8"
                  src={st.img.src}
                  alt={st.img.alt}
                  width={st.img.w}
                  height={st.img.h}
                  title={st.img.title}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="navy" labelledBy="measures-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="measures-title">Four measures from every camera</H2>
            <dl className="mt-10 border-t border-white/15">
              {measures.map((m) => (
                <div key={m.name} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-4">
                  <dt className="font-serif text-xl font-bold">{m.name}</dt>
                  <dd className="text-right text-white/70">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <BrowserFrame
            className="lg:col-span-7"
            tone="navy"
            src={s.image.src}
            alt={s.image.alt}
            width={s.image.width}
            height={s.image.height}
            title="TMC · Analysis result"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>
      </Section>

      <Section tone="mist" labelledBy="ops-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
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
          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="font-serif text-2xl font-bold">What we need from you</h3>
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
