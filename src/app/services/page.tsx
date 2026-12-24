import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { HRail, NeedPicker, OffsetSplit } from "@/components/site/patterns";
import { services } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Roadway data collection, traffic data collection, transportation intelligence and traffic management for transportation agencies, municipalities and engineering firms.",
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
      <PhotoHero
        photo={{ src: "/hero/road-5.webp", alt: "A highway interchange and the neighbourhoods around it, seen from the air", position: "50% 55%" }}
        section="Services"
        title="Roadway data and engineering services"
        lead="We collect the data, an engineer checks it, and you get what you need to plan maintenance, design projects and run the network."
      />
      {/* /HERO */}

      <HRail
        head={
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <H2 id="lines-title" className="lg:col-span-7">
              Four services, one team in the field and at the desk
            </H2>
            <Lead className="lg:col-span-5">Keep scrolling: each service slides in with what it covers and what you receive.</Lead>
          </div>
        }
      >
        {services.map((s, i) => (
          <article
            key={s.slug}
            className="lift group flex w-[84vw] shrink-0 snap-start flex-col border border-rule bg-white sm:w-[34rem] lg:w-[40rem] xl:w-[44rem]"
          >
            <Link href={s.href} tabIndex={-1} aria-hidden className="zoom block aspect-[16/9] overflow-hidden bg-mist">
              <Image src={s.image.src} alt="" width={s.image.width} height={s.image.height} sizes="(min-width: 1024px) 44rem, 84vw" className="h-full w-full object-cover object-top" />
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-serif text-lg font-bold text-orange-btn">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-[1.5rem] leading-tight font-normal sm:text-[1.75rem]">
                <Link href={s.href} className="ulink-in">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-4 leading-relaxed text-ink-2">{s.summary}</p>
              <p className="mt-auto pt-6 text-[0.9375rem] leading-relaxed">
                <span className="font-medium text-ink">You receive: </span>
                <span className="text-ink-2">{s.deliverables}</span>
              </p>
            </div>
          </article>
        ))}
      </HRail>

      <Section tone="mist" labelledBy="fit-title">
        <div className="max-w-[44rem]">
          <H2 id="fit-title">Not sure which service you need?</H2>
          <Lead className="mt-5">Pick the sentence closest to what you are trying to do. Many projects use two or more services together.</Lead>
        </div>
        <div className="mt-12">
          <NeedPicker
            needs={needs.map((n) => ({ need: n.need, target: n.service }))}
            targets={services.map((s) => ({ name: s.name, text: s.summary, href: s.href, img: { src: s.image.src, alt: s.image.alt, w: s.image.width, h: s.image.height } }))}
          />
        </div>
      </Section>

      <section aria-labelledby="review-title" className="bg-white py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <OffsetSplit
            media={
              <div className="zoom border border-rule bg-white shadow-frame">
                <Image
                  src="/images/real/adams-annotate-r3-7-r8-3.webp"
                  alt="The AdAMS annotation tool on a road frame, with a sign marked and labelled R3-7 and R8-3 by a reviewer"
                  width={1285}
                  height={727}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="block h-auto w-full"
                />
              </div>
            }
          >
            <H2 id="review-title">A person checks every result before it leaves us</H2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/80">
              Models do the first pass on every frame. Then a trained reviewer goes through the detections: signs are confirmed against their MUTCD code, distress ratings
              against ASTM D6433, counts against the video. Anything the reviewer cannot confirm is corrected or left out.
            </p>
          </OffsetSplit>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
