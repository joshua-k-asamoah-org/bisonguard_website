import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Button, H2, Lead, Section } from "@/components/site/ui";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Research",
  description: "Applied research by the InfiniCity Labs team in pavement analysis, traffic safety, multimodal AI and mobility, and where it goes into our platforms.",
  alternates: { canonical: "/research" },
};

const areas = [
  {
    id: "pavement",
    title: "Pavement analysis",
    topics: ["Estimating pavement condition indices straight from images", "Measuring roughness from a phone's motion sensors", "Running the models on the device, at the edge"],
    feeds: [
      { name: "AdAMS", href: "/platforms/adams" },
      { name: "RoadLogger", href: "/platforms/roadlogger" },
    ],
    img: { src: "/media/products/adams/crack-detect.webp", w: 1320, h: 760, alt: "A survey frame with cracks boxed by the detection model" },
  },
  {
    id: "traffic-safety",
    title: "Traffic safety",
    topics: ["Detecting anomalies in traffic video", "Spotting helmet violations and distracted driving", "Describing traffic events in plain language"],
    feeds: [{ name: "TMC", href: "/platforms/tmc" }],
    img: { src: "/media/products/tmc/cam-shrewsbury.webp", w: 661, h: 326, alt: "A highway camera frame with a truck detected and labelled" },
  },
  {
    id: "multimodal",
    title: "Multimodal AI",
    topics: ["Vision-language models that caption road and traffic video", "Searching footage by what happens in it", "Letting engineers ask questions of their video"],
    feeds: [{ name: "PaveXpert in AdAMS", href: "/platforms/adams" }],
    img: { src: "/media/products/adams/card.webp", w: 1360, h: 850, alt: "An AdAMS recording with its gyroscope data and the analyses linked to it" },
  },
  {
    id: "mobility",
    title: "Mobility",
    topics: ["Traffic prediction from loop detectors", "High-resolution traffic parameters from LiDAR", "Datasets for scene understanding"],
    feeds: [
      { name: "Turnflow", href: "/platforms/turnflow" },
      { name: "TMC", href: "/platforms/tmc" },
    ],
    img: { src: "/media/products/turnflow/camera9-annotated.webp", w: 1920, h: 1080, alt: "Tracked vehicles at an intersection in Turnflow's annotated output" },
  },
];

export default function ResearchPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/engineers.webp", alt: "Two engineers reading code together on a laptop", position: "50% 35%" }}
        section="Research"
        title="The research under our platforms"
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
          <figure className="grid grid-cols-2 gap-2 lg:col-span-8">
            <Image
              src="/media/products/adams/crack-detect.webp"
              alt="A pavement survey frame with cracks boxed by the detection model"
              width={1320}
              height={760}
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="col-span-2 h-auto w-full"
            />
            <Image
              src="/media/products/turnflow/camera9-annotated.webp"
              alt="Vehicles tracked and labelled at an intersection in Turnflow's annotated output"
              width={1920}
              height={1080}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
            <Image
              src="/media/products/tmc/cam-shrewsbury.webp"
              alt="A highway camera frame with a truck detected and classified"
              width={661}
              height={326}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <Section tone="mist" labelledBy="areas-title">
        <H2 id="areas-title">Four areas, and where each one goes</H2>
        <div className="mt-12 divide-y divide-rule border-y border-rule">
          {areas.map((a) => (
            <Reveal key={a.id}>
              <article id={a.id} aria-labelledby={`${a.id}-title`} className="grid scroll-mt-24 gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
                <div className="lg:col-span-4">
                  <h3 id={`${a.id}-title`} className="font-serif text-[2rem] leading-tight font-bold">
                    {a.title}
                  </h3>
                  <p className="mt-4 text-base text-ink-2">Goes into</p>
                  <p className="mt-1 flex flex-wrap gap-x-4">
                    {a.feeds.map((f) => (
                      <Link key={f.name} href={f.href} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                        {f.name}
                      </Link>
                    ))}
                  </p>
                </div>
                <ul className="space-y-3 lg:col-span-7 lg:col-start-6">
                  {a.topics.map((t) => (
                    <li key={t} className="border-l-2 border-ink/15 pl-4 text-[1.0625rem] leading-relaxed text-ink-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="lab-title">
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
              <dt className="text-sm text-ink-3">Origin</dt>
              <dd className="mt-1 font-semibold text-ink">SMART Lab, North Dakota State University</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-3">Fields</dt>
              <dd className="mt-1 font-semibold text-ink">Computer vision and transportation engineering</dd>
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
