import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, H2, Lead, PageOpening, Section, TextLink } from "@/components/site/ui";
import { approach } from "@/content/company";
import { Accordion } from "@/components/site/motion-bits";
import { faqGroups } from "@/content/faqs";
import { cn } from "@/lib/utils";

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
      <PageOpening
        title="How a project runs"
        lead="Every engagement follows the same four steps, whether it is one intersection count or a survey of a whole network. You always know what we need from you and what comes next."
      />

      {approach.map((step, i) => {
        const d = detail[i];
        const tone = i % 2 === 0 ? "white" : "mist";
        return (
          <Section key={step.title} tone={tone} labelledBy={`step-${i}`}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-serif text-[4.5rem] leading-none font-bold text-orange">{i + 1}</p>
                <h2 id={`step-${i}`} className="t-h2 mt-4">
                  {step.title}
                </h2>
                <Lead className="mt-5">{step.text}</Lead>
                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold text-ink">From you</h3>
                    <ul className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-ink-2">
                      {d.you.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">From us</h3>
                    <ul className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-ink-2">
                      {d.we.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className={cn("lg:col-span-7 lg:pt-20", i % 2 === 1 && "lg:order-first")}>
                <Image src={d.img.src} alt={d.img.alt} width={d.img.w} height={d.img.h} className="h-auto w-full border border-rule" sizes="(min-width: 1024px) 55vw, 100vw" />
              </div>
            </div>
          </Section>
        );
      })}

      <Section tone="navy" labelledBy="size-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="size-title">One survey or a whole program</H2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-white/20 pt-6">
              <h3 className="text-lg font-semibold">A single job</h3>
              <p className="mt-2 leading-relaxed text-white/70">
                One count, one corridor study, one sign inventory. Scoped, collected and delivered as a self-contained project.
              </p>
            </div>
            <div className="border-t border-white/20 pt-6">
              <h3 className="text-lg font-semibold">A network program</h3>
              <p className="mt-2 leading-relaxed text-white/70">
                Repeat surveys across the network, so each year&apos;s results sit beside the last and you can see how condition and safety are changing.
              </p>
            </div>
          </div>
        </div>
      </Section>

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
