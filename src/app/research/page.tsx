import type { Metadata } from "next";
import Link from "next/link";
import { Button, H2, Lead, Section } from "@/components/site/ui";
import { Bento } from "@/components/site/patterns";
import { publications } from "@/content/publications";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Pavement and traffic AI research",
  description: "Papers and applied research from the InfiniCity Labs team in pavement assessment, traffic safety, multimodal AI and mobility.",
  alternates: { canonical: "/research" },
};

const areas = [
  {
    id: "pavement",
    title: "Pavement analysis",
    topics: ["Estimating pavement condition indices straight from images", "Measuring roughness from a phone's motion sensors", "Running the models on the device, at the edge"],
    feeds: [
      { name: "AdAMS", href: "/products/adams" },
      { name: "RoadLogger", href: "/products/roadlogger" },
    ],
  },
  {
    id: "traffic-safety",
    title: "Traffic safety",
    topics: ["Detecting anomalies in traffic video", "Spotting helmet violations and distracted driving", "Describing traffic events in plain language"],
    feeds: [{ name: "TMC", href: "/products/tmc" }],
  },
  {
    id: "multimodal",
    title: "Multimodal AI",
    topics: ["Vision-language models that caption road and traffic video", "Searching footage by what happens in it", "Letting engineers ask questions of their video"],
    feeds: [{ name: "PaveXpert in AdAMS", href: "/products/adams" }],
  },
  {
    id: "mobility",
    title: "Mobility",
    topics: ["Traffic prediction from loop detectors", "High-resolution traffic parameters from LiDAR", "Datasets for scene understanding"],
    feeds: [
      { name: "Turnflow", href: "/products/turnflow" },
      { name: "TMC", href: "/products/tmc" },
    ],
  },
];

export default function ResearchPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/engineers.webp", alt: "Two engineers reading code together on a laptop", position: "50% 35%" }}
        section="Research"
        title="The research under our products"
        lead="Applied research in computer vision and transportation engineering, and where each area goes into the software."
        cta={{ label: "Work with our researchers", href: "/contact" }}
      />

      <section className="bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Three of the models in use today</h2>
            <p className="mt-7 max-w-[28rem] leading-relaxed text-ink-2">
              Cracks found in a pavement survey, vehicles tracked through an intersection, and a truck classified on a highway camera. Each one runs in AdAMS,
              Turnflow or TMC.
            </p>
          </div>
          <Bento
            className="lg:col-span-8"
            items={[
              { src: "/media/products/adams/crack-detect.webp", alt: "A pavement survey frame with cracks boxed by the detection model", w: 1320, h: 760, span: "col-span-2 row-span-2 lg:col-span-6", title: "Cracks found in a pavement survey", href: "/products/adams" },
              { src: "/media/products/turnflow/camera9-annotated.webp", alt: "Vehicles tracked and labeled at an intersection in Turnflow's annotated output", w: 1920, h: 1080, span: "col-span-1 row-span-1 lg:col-span-3", title: "Vehicles tracked", href: "/products/turnflow" },
              { src: "/media/products/tmc/cam-shrewsbury.webp", alt: "A highway camera frame with a truck detected and classified", w: 661, h: 326, span: "col-span-1 row-span-1 lg:col-span-3", title: "A truck classified", href: "/products/tmc" },
            ]}
          />
        </div>
      </section>

      <Section tone="mist" labelledBy="areas-title">
        <H2 id="areas-title">Four areas, and where each one goes</H2>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-12 grid gap-px bg-rule md:grid-cols-2">
          {areas.map((a, i) => (
            <li key={a.id} id={a.id} style={{ ["--i" as string]: i }} className="scroll-mt-28 bg-mist p-8 lg:p-10">
              <p className="font-serif text-lg font-bold text-orange">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-[1.625rem] leading-tight font-normal text-ink">{a.title}</h3>
              <ul className="mt-4 space-y-2 text-ink-2">
                {a.topics.map((t) => (
                  <li key={t} className="border-l-2 border-ink/15 pl-3">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.9375rem] text-ink-3">
                Goes into{" "}
                {a.feeds.map((f, j) => (
                  <span key={f.name}>
                    <Link href={f.href} className="ulink font-medium text-ink">
                      {f.name}
                    </Link>
                    {j < a.feeds.length - 1 ? " and " : ""}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Papers */}
      <Section id="papers" labelledBy="papers-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="papers-title" className="lg:col-span-6">
            Selected papers
          </H2>
          <Lead className="lg:col-span-6">Published work by members of our team and their co-authors. Each one links to the paper.</Lead>
        </div>
        <ul className="mt-10 border-t border-rule">
          {publications.map((p) => (
            <li key={p.url} className="grid gap-x-8 gap-y-3 border-b border-rule py-7 lg:grid-cols-12">
              <p className="font-mono text-[0.8125rem] text-orange-btn uppercase lg:col-span-2">
                {p.year} · {p.topic}
              </p>
              <div className="lg:col-span-7">
                <h3 className="font-serif text-xl leading-snug font-bold">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="ulink-in">
                    {p.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 leading-relaxed text-ink-2">{p.summary}</p>
              </div>
              <p className="text-sm leading-relaxed text-ink-3 lg:col-span-3">
                <span className="block font-medium text-ink">{p.venue}</span>
                {p.authors}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="lab-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <H2 id="lab-title">From the lab to the road</H2>
            <Lead className="mt-5">
              We hold our work to accurate, verifiable data and to recommendations a client can stand behind. That is why a trained reviewer still checks what the models
              produce before it reaches anyone.
            </Lead>
          </div>
          <dl className="grid gap-6 border-t border-ink/20 pt-6 sm:grid-cols-2 lg:col-span-6">
            <div>
              <dt className="text-sm text-ink-3">Fields</dt>
              <dd className="mt-1 font-medium text-ink">Computer vision and transportation engineering</dd>
            </div>
          </dl>
        </div>
      </Section>

      <section aria-labelledby="collab-title" className="bg-navy py-20 text-white lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="collab-title" className="t-h2 max-w-[20ch]">
              Working on a research question about roads?
            </h2>
            <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/75 sm:text-lg">
              We work with universities and agencies on applied research. Tell us what you are studying and the data you have.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/contact">Get in touch</Button>
          </div>
        </div>
      </section>
    </>
  );
}
