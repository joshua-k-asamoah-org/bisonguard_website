import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, H2, Section, TextLink } from "@/components/site/ui";
import { ProgressTimeline } from "@/components/site/patterns";
import { approach } from "@/content/company";
import { Accordion } from "@/components/site/motion-bits";
import { faqGroups } from "@/content/faqs";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Our approach",
  description: "How a project with InfiniCity Labs runs: scoping, field data collection, AI processing with engineer review, and analysis and delivery.",
  alternates: { canonical: "/approach" },
};

const detail = [
  {
    you: ["The network, corridor or intersections in scope", "The assets or studies you need", "Deadlines and the decision the data feeds"],
    we: ["Confirm the study periods and collection method", "Agree the deliverables and their formats", "Send a plan and a quote"],
    img: { src: "/media/iri-map-fargo.webp", w: 1140, h: 820, alt: "A map of Fargo with surveyed road segments, used to agree what a survey will cover" },
  },
  {
    you: ["Access to your existing cameras, if we use them", "Any imagery you already hold", "A contact for the field crew"],
    we: ["Drive the network with mounted cameras", "Set up RoadLogger on your crews' phones", "Record from agency cameras or temporary ones"],
    img: { src: "/media/products/adams/drive-frame.webp", w: 821, h: 460, alt: "A survey frame from a vehicle-mounted camera on a city street" },
  },
  {
    you: ["Nothing. This step is ours."],
    we: ["Run detection on every frame", "Have a trained reviewer check each detection", "Correct or drop anything that cannot be confirmed"],
    img: { src: "/images/real/adams-annotate-r3-7-r8-3.webp", w: 1285, h: 727, alt: "A reviewer labelling a sign as R3-7 and R8-3 in the AdAMS annotation tool" },
  },
  {
    you: ["Review the draft with us", "Tell us what your stakeholders need to see"],
    we: ["Deliver ratings, inventories, studies and recommendations", "Provide GIS-ready layers and reports", "Load the results into AdAMS or TMC if you use them"],
    img: { src: "/images/real/road-operation-center.webp", w: 1293, h: 727, alt: "The Road Operation Center dashboard with defect cases on a map, one of the places results are delivered" },
  },
];

export default function ApproachPage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/plans.webp", alt: "Two engineers going over a set of road plans at a table", position: "50% 40%" }}
        section="Our approach"
        title="How a project runs"
        lead="The same four steps whether it is one intersection count or a survey of a whole network. You always know what we need from you and what comes next."
      />

      <section className="bg-white pt-16 text-ink [color-scheme:light] lg:pt-24">
        <div className="wrap">
          <h2 className="t-h2 max-w-[20ch]">Four steps, from scoping to delivery</h2>
        </div>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-12 grid grid-cols-2 gap-px bg-rule lg:mt-16 lg:grid-cols-4">
          {approach.map((step, i) => (
            <li key={step.title} style={{ ["--i" as string]: i }} className="bg-white">
              <a href={`#step-${i}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
                  <Image
                    src={detail[i].img.src}
                    alt={detail[i].img.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
                  />
                </div>
                <p className="flex items-baseline gap-3 px-5 py-5 sm:px-6">
                  <span className="font-serif text-2xl font-bold text-orange">{i + 1}</span>
                  <span className="text-lg font-semibold group-hover:underline group-hover:decoration-orange group-hover:decoration-2 group-hover:underline-offset-4">
                    {step.title}
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* Who does what: a line fills as the four steps go by */}
      <Section tone="mist" labelledBy="who-title">
        <H2 id="who-title" className="max-w-[20ch]">
          Who does what at each step
        </H2>
        <ProgressTimeline
          className="mt-16"
          items={approach.map((step, i) => ({
            title: step.title,
            body: <p id={`step-${i}`} className="scroll-mt-28">{step.text}</p>,
            aside: (
              <div className="grid gap-px bg-rule sm:grid-cols-2">
                <div className="bg-white p-6">
                  <h4 className="font-semibold text-ink">From you</h4>
                  <ul className="mt-3 space-y-2 leading-relaxed text-ink-2">
                    {detail[i].you.map((t) => (
                      <li key={t} className="border-l-2 border-ink/15 pl-3">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-navy p-6 text-white">
                  <h4 className="font-semibold">From us</h4>
                  <ul className="mt-3 space-y-2 leading-relaxed text-white/75">
                    {detail[i].we.map((t) => (
                      <li key={t} className="border-l-2 border-orange pl-3">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ),
          }))}
        />
      </Section>

      {/* One survey or a program: two panels, one lifts toward you */}
      <section aria-labelledby="size-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <H2 id="size-title">One survey or a whole program</H2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div data-reveal="left" suppressHydrationWarning className="lift border-2 border-ink p-8 lg:p-12">
              <h3 className=" font-serif text-[1.75rem] font-bold">A single job</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">
                One count, one corridor study, one sign inventory. Scoped, collected and delivered as a self-contained project.
              </p>
            </div>
            <div data-reveal="right" suppressHydrationWarning style={{ ["--d" as string]: "150ms" }} className="lift bg-orange-btn p-8 text-white lg:p-12">
              <h3 className=" font-serif text-[1.75rem] font-bold">A network program</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/90">
                Repeat surveys across the network, so each year&apos;s results sit beside the last and you can see how condition and safety are changing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section tone="mist" labelledBy="afaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="afaq-title">Questions about working with us</H2>
            <TextLink href="/faq" className="mt-6">
              All questions
            </TextLink>
          </div>
          <Accordion
            items={faqGroups.flatMap((g) => g.items).filter((f) =>
              [
                "Can we try it on our own roads before committing?",
                "How long does it take to get results from a survey?",
                "How is our footage and data handled?",
                "We already use another asset system. Can you fit in?",
                "How is pricing structured?",
              ].includes(f.q),
            )}
            className="lg:col-span-8"
          />
        </div>
      </Section>

      <ClosingCta title="Start with step one" lead="Tell us what you need to know and by when. We will set up a call to scope the work." />
    </>
  );
}
