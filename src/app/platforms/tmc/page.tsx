import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import Image from "next/image";
import Link from "next/link";
import { BrowserFrame, Button, ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { getPlatform } from "@/content/catalog";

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
  { src: "/media/products/tmc/cam-109.webp", w: 259, h: 101, alt: "Daytime camera over a divided highway" },
  { src: "/media/products/tmc/cam-jefferson.webp", w: 259, h: 101, alt: "Daytime camera over a multi-lane road" },
  { src: "/media/products/turnflow/camera9-source.webp", w: 1920, h: 1080, alt: "Intersection camera with all four approaches in view" },
];

export default function TmcPage() {
  return (
    <>
      {/* HERO */}
      <section className="-mt-20 bg-navy pt-20 text-white">
        <div className="wrap pt-12 lg:pt-16">
          <p className="text-white/70">
            <Link href="/platforms" className="underline decoration-orange decoration-2 underline-offset-4 hover:text-white">
              Platforms
            </Link>{" "}
            / TMC, the {p.fullName}
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="t-h1 max-w-[16ch] lg:col-span-7">Every traffic camera in one workspace</h1>
            <div className="lg:col-span-5">
              <p className="text-[1.0625rem] leading-relaxed text-white/80">{p.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/request-a-demo">Request a demo</Button>
                <Button href={p.signIn!} kind="outline-light">
                  Sign in to TMC
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap mt-12 pb-16 lg:mt-14 lg:pb-24">
          <BrowserFrame
            src="/media/products/tmc/card-analysis.webp"
            alt="A TMC analysis of a highway camera: the detected truck in frame, vehicle counts, speed, occupancy and density over time"
            width={1456}
            height={908}
            tone="navy"
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </div>
      </section>
      {/* /HERO */}

      <section aria-labelledby="wall-title" className="bg-navy-2 py-16 text-white lg:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="wall-title" className="font-serif text-2xl font-bold sm:text-3xl">
              The live wall
            </h2>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-1.5 md:grid-cols-3">
            {wall.map((c) => (
              <li key={c.src} className="relative aspect-video overflow-hidden bg-black">
                <Image src={c.src} alt={c.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section labelledBy="features-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="features-title">What TMC does</H2>
            <Lead className="mt-5">Designed for the people who watch the network every day, and for the engineers who need numbers from the same cameras.</Lead>
          </div>
          <dl className="grid border-t border-rule sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {features.map((f) => (
              <div key={f.title} className="border-b border-rule py-6">
                <dt className="text-lg font-semibold text-ink">{f.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="mist" labelledBy="screens-title">
        <H2 id="screens-title">Inside the workspace</H2>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <BrowserFrame
            src="/media/products/tmc/camera-map.webp"
            alt="The TMC camera map with connected cameras pinned across a metro area"
            width={1456}
            height={345}
            title="TMC · Camera map"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <BrowserFrame
            src="/media/products/tmc/record-manager.webp"
            alt="The TMC recording manager with live camera previews and the list of recordings"
            width={1740}
            height={865}
            title="TMC · Recordings"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <BrowserFrame
            src="/media/products/tmc/analyses.webp"
            alt="The TMC analyses list with each job, its camera and status"
            width={1719}
            height={865}
            title="TMC · Analyses"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <BrowserFrame
            src="/media/products/tmc/results.webp"
            alt="A TMC analysis result with a truck detected on a highway camera and volume, speed and occupancy beside it"
            width={1719}
            height={865}
            title="TMC · Analysis result"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </Section>

      <Section labelledBy="who-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <H2 id="who-title">Who uses TMC</H2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-2">
              Traffic management centers, city transportation departments, and corridor and signal engineers. If you would rather we set it up and run it on your
              cameras, that is our traffic management service.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <TextLink href="/services/traffic-management">Traffic management service</TextLink>
          </div>
        </div>
      </Section>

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
