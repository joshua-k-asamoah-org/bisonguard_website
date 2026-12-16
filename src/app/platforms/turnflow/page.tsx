import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { productFaqs } from "@/content/faqs";
import { BeforeAfter } from "@/components/site/before-after";
import { TurningMovements } from "@/components/site/figures";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { HRail, StatBand } from "@/components/site/patterns";
import Image from "next/image";
import { getPlatform } from "@/content/catalog";
import { Desktop, real } from "@/components/site/devices";
import { PhotoHero } from "@/components/site/photo-hero";

const p = getPlatform("turnflow");

export const metadata: Metadata = {
  title: "Turnflow",
  description: "Turnflow counts turning movements from intersection video, keeps the evidence for every passage and produces an engineering report.",
  alternates: { canonical: p.href },
};

const steps = [
  {
    title: "Choose the footage",
    text: "Upload a recording, or pick a public traffic camera from the built-in directory and record the window you need.",
    img: { src: "/media/products/turnflow/source.webp", w: 1720, h: 867, alt: "Choosing the footage for a count in Turnflow: a recording upload or a public traffic camera", title: "Turnflow · Source" },
  },
  {
    title: "Draw the zones",
    text: "Draw a zone on each approach, or trace example paths, and name the movements between them. Test the layout before running it.",
    img: { src: "/media/products/turnflow/zones.webp", w: 1686, h: 948, alt: "An intersection camera frame with zones drawn on each approach", title: "Turnflow · Zones" },
  },
  {
    title: "Run the count",
    text: "Turnflow tracks every vehicle through the intersection and adds its passage to the movement it made, interval by interval.",
    img: { src: "/media/products/turnflow/run.webp", w: 1235, h: 867, alt: "A count running on intersection video with the movement totals updating beside it", title: "Turnflow · Run" },
  },
  {
    title: "Review the evidence",
    text: "Every passage keeps the clip that produced it. Reviewers watch samples, confirm or correct them and compare runs before anything is shared.",
    img: { src: "/media/products/turnflow/review.webp", w: 1235, h: 865, alt: "The review screen with a passage's video clip and the list of passages to confirm", title: "Turnflow · Review" },
  },
  {
    title: "Export the report",
    text: "Counts by movement and interval, with observed and adjusted values kept apart, exported as a PDF or Word report.",
    img: { src: "/media/products/turnflow/analysis.webp", w: 1235, h: 867, alt: "Turnflow's traffic intelligence view: movement volumes by approach and a diagram of the paths through the intersection", title: "Turnflow · Analysis" },
  },
];

export default function TurnflowPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/hero/road-3.webp", alt: "A downtown intersection with crosswalks and parked cars, seen from directly above", position: "50% 50%" }}
        section="Platforms"
        sectionHref="/platforms"
        crumb="Turnflow"
        title="Turning movement counts from video"
        lead={p.summary}
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      <section className="bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="t-h2 lg:col-span-6">The same frame, before and after the count</h2>
            <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              Drag across the frame: the raw intersection camera on one side, the same frame after Turnflow has counted it on the other.
            </p>
          </div>
          <BeforeAfter
            className="mx-auto mt-12 max-w-[70rem]"
            width={1920}
            height={1080}
            sizes="(min-width: 1280px) 1200px, 100vw"
            before={{ src: "/media/products/turnflow/camera9-source.webp", alt: "The raw frame from an intersection camera", label: "Camera" }}
            after={{
              src: "/media/products/turnflow/camera9-annotated.webp",
              alt: "The same frame after Turnflow: each vehicle boxed and labelled, with the running movement counts",
              label: "Counted",
            }}
          />
        </div>
      </section>

      <Section labelledBy="tm-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <H2 id="tm-title">Twelve movements, every vehicle accounted for</H2>
            <Lead className="mt-5">
              Left, through and right from each of four approaches. Turnflow counts them from zone pairs or traced paths, and keeps track of which minutes of video were
              covered, so a gap in the footage is never read as zero traffic.
            </Lead>
            <Ticks
              className="mt-7"
              items={["Counts by movement and interval", "Headways and lane occupancy at a line you draw", "Studies that combine several periods at one site without double counting"]}
            />
          </div>
          <TurningMovements className="mx-auto w-full max-w-sm lg:col-span-6" />
        </div>
      </Section>

      {/* Figures from one real Turnflow project */}
      <section aria-labelledby="figs-title" className="bg-mist py-20 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap">
          <h2 id="figs-title" className="text-lg font-semibold text-ink-2">
            From the dashboard of one vehicle counting research project
          </h2>
          <StatBand
            tone="white"
            className="mt-10 md:!grid-cols-4"
            stats={[
              { value: "1,529", label: "Vehicles counted in the latest run" },
              { value: "46", label: "Saved runs in the project" },
              { value: "27,361", label: "Public traffic cameras in the built-in directory" },
              { value: "28", label: "States the camera directory covers" },
            ]}
          />
        </div>
      </section>

      <Section tone="navy" labelledBy="dash-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="dash-title" className="lg:col-span-6">
            One dashboard per counting project
          </H2>
          <p className="text-[1.0625rem] leading-relaxed text-white/80 lg:col-span-5 lg:col-start-8">
            Vehicles counted, movement passages, saved runs and the latest annotated output, for every camera in the study.
          </p>
        </div>
        <Desktop shot={real.turnflow} className="mt-12 lg:mt-14" />
      </Section>

      {/* A count, start to finish: the steps move sideways as you scroll */}
      <HRail
        tone="white"
        head={
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <H2 id="steps-title" className="lg:col-span-6">
              A count, start to finish
            </H2>
            <Lead className="lg:col-span-6">Five steps in Turnflow, from choosing the footage to exporting the report.</Lead>
          </div>
        }
      >
        {steps.map((st, i) => (
          <article key={st.title} className="flex w-[84vw] shrink-0 snap-start flex-col sm:w-[32rem] lg:w-[38rem]">
            <div className="zoom overflow-hidden border border-rule bg-mist shadow-frame">
              <Image src={st.img.src} alt={st.img.alt} width={st.img.w} height={st.img.h} sizes="(min-width: 1024px) 38rem, 84vw" className="block aspect-[16/10] h-auto w-full object-cover object-top" />
            </div>
            <div className="mt-6 flex gap-5">
              <span className="font-serif text-[2.75rem] leading-none font-bold text-orange">{i + 1}</span>
              <div>
                <h3 className="font-serif text-[1.5rem] leading-tight font-bold">{st.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{st.text}</p>
              </div>
            </div>
          </article>
        ))}
      </HRail>

      <Section labelledBy="who-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <H2 id="who-title">Who uses Turnflow</H2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-2">
              Traffic engineering consultancies, city and county traffic departments, and teams preparing traffic impact studies. If you would rather hand us the
              intersections and get the counts back, that is our traffic data collection service.
            </p>
            <TextLink href="/services/traffic-data-collection" className="mt-6">
              Traffic data collection service
            </TextLink>
          </div>
          <BrowserFrame
            className="lg:col-span-6"
            src="/media/products/turnflow/results.webp"
            alt="Turnflow count results with vehicles counted, passages and run details"
            width={1380}
            height={868}
            title="Turnflow · Results"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </Section>

      <Section tone="mist" labelledBy="pfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="pfaq-title">Questions about Turnflow</H2>
          </div>
          <Accordion items={productFaqs["turnflow"]} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Count your next intersection in Turnflow" lead="We will run a count with you on footage from an intersection you know, and show the review and report." />
    </>
  );
}
