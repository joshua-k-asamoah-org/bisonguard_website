import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { BrowserFrame, ClosingCta, Deliverables, H2, Lead, PageOpening, Section, TextLink, Ticks } from "@/components/site/ui";
import { services } from "@/content/catalog";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Roadway data collection, traffic data collection, traffic intelligence and traffic management for transportation agencies, municipalities and engineering firms.",
  alternates: { canonical: "/services" },
};

const needs = [
  { need: "A PCI score for every segment before the next budget cycle", service: 0 },
  { need: "A sign inventory with MUTCD codes for the whole city", service: 0 },
  { need: "Crews to report defects from the trucks they already drive", service: 0 },
  { need: "Turning movement counts for a traffic impact study", service: 1 },
  { need: "Vehicle classification on a corridor, by FHWA class", service: 1 },
  { need: "Pedestrian and bicycle volumes at a school crossing", service: 1 },
  { need: "To know which intersections carry the most conflict risk", service: 2 },
  { need: "New signal timing plans built from current counts", service: 2 },
  { need: "A ranked list of maintenance needs that fits the budget", service: 2 },
  { need: "One view of the city's traffic cameras, live and recorded", service: 3 },
  { need: "Counts and safety events from cameras you already own", service: 3 },
];

export default function ServicesPage() {
  return (
    <>
      <PageOpening
        title="Roadway data and engineering services"
        lead="We collect the data, process it with computer vision, have an engineer check it and deliver what your team needs to plan maintenance, design projects and run the network. Hire us for a single survey or a full network program."
        aside={
          <ol className="border-t border-white/15">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-white/15">
                <Link href={s.href} className="group grid grid-cols-[2.5rem_1fr] gap-x-3 py-5 hover:text-white">
                  <span className="font-mono text-sm text-orange">0{i + 1}</span>
                  <span>
                    <span className="block text-[1.0625rem] font-semibold underline-offset-4 group-hover:underline">{s.short}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/65">{s.line}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        }
      />

      <Section labelledBy="lines-title">
        <h2 id="lines-title" className="sr-only">
          The four services
        </h2>
        <div className="space-y-24 lg:space-y-32">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                  <BrowserFrame {...s.image} title={s.short} sizes="(min-width: 1024px) 55vw, 100vw" />
                </div>
                <div className="lg:col-span-5">
                  <p className="font-mono text-sm text-ink-3">
                    0{i + 1} <span className="ml-2">{s.group}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-[1.75rem] leading-[1.15] font-bold sm:text-[2rem]">{s.name}</h3>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">{s.summary}</p>
                  <Ticks items={s.covers} className="mt-6" />
                  <Deliverables className="mt-7">{s.deliverables}</Deliverables>
                  <TextLink href={s.href} className="mt-6">
                    Read about {s.short.toLowerCase()}
                  </TextLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="mist" labelledBy="fit-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="fit-title">Not sure which service you need?</H2>
            <Lead className="mt-5">Find the sentence closest to what you are trying to do. Many projects use two or more services together.</Lead>
          </div>
          <div className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/30 text-sm text-ink-3">
                  <th scope="col" className="py-3 pr-6 font-semibold">
                    You need
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Start with
                  </th>
                </tr>
              </thead>
              <tbody>
                {needs.map((n) => {
                  const s = services[n.service];
                  return (
                    <tr key={n.need} className="border-b border-rule align-top">
                      <td className="py-4 pr-6 text-[0.9375rem] leading-relaxed text-ink sm:text-base">{n.need}</td>
                      <td className="py-4 text-[0.9375rem] sm:text-base">
                        <Link href={s.href} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                          {s.short}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section tone="navy" labelledBy="review-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="review-title">A person checks every result before it leaves us</H2>
            <Lead tone="navy" className="mt-5">
              Models do the first pass on every frame. Then a trained reviewer goes through the detections: signs are confirmed against their MUTCD code, distress
              ratings against ASTM D6433, counts against the video. Anything the reviewer cannot confirm is corrected or left out.
            </Lead>
          </div>
          <figure className="lg:col-span-7">
            <div className="overflow-hidden border border-white/15">
              <Image
                src="/images/real/adams-annotate-r3-7-r8-3.webp"
                alt="The AdAMS annotation tool on a road frame, with a sign marked and labelled R3-7 and R8-3 by a reviewer"
                width={1285}
                height={727}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-white/60">A reviewer labelling a sign in AdAMS as R3-7 and R8-3.</figcaption>
          </figure>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
