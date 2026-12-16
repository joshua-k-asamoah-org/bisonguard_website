import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { BrowserFrame, ClosingCta, Deliverables, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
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
      {/* HERO */}
      <section className="relative isolate -mt-20 flex min-h-[34rem] items-end overflow-clip bg-navy text-white md:min-h-[70svh]">
        <Image
          src="/media/products/adams/hero-stop.webp"
          alt="A survey frame from a vehicle-mounted camera on a downtown street, with a stop sign detected ahead"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />
        <div className="wrap pt-40 pb-14 lg:pb-20">
          <h1 className="t-display max-w-[14ch]">Roadway data and engineering services</h1>
          <p className="mt-6 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
            We collect the data, an engineer checks it, and you get what you need to plan maintenance, design projects and run the network.
          </p>
        </div>
      </section>
      {/* /HERO */}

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
                  <h3 className="font-serif text-[1.75rem] leading-[1.15] font-bold sm:text-[2rem]">{s.name}</h3>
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
          </figure>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
