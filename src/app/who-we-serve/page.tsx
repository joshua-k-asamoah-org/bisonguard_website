import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta, H2, Section } from "@/components/site/ui";
import { getPlatform, getService } from "@/content/catalog";
import { clients } from "@/content/company";
import { Partners, Testimonial } from "@/components/site/proof";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Who we serve",
  description: "State DOTs, cities, counties and municipalities, MPOs and regional agencies, and the engineering firms that support them.",
  alternates: { canonical: "/who-we-serve" },
};

const fit: Record<string, { needs: string[]; services: string[]; platforms: string[]; img: { src: string; w: number; h: number; alt: string } }> = {
  "state-dots": {
    needs: ["Condition data across a large network, on a repeat cycle", "Asset inventories that feed existing management systems", "Corridor studies and safety assessments"],
    services: ["roadway-data-collection", "traffic-intelligence"],
    platforms: ["adams", "tmc"],
    img: { src: "/media/products/adams/crack-detect.webp", w: 1320, h: 760, alt: "A rural two-lane road from a survey vehicle, with cracks boxed by the detection model" },
  },
  "local-agencies": {
    needs: ["A pavement management plan the council can follow", "A sign inventory with MUTCD codes", "Safer intersections and a way to run daily road operations"],
    services: ["roadway-data-collection", "traffic-intelligence", "traffic-management"],
    platforms: ["adams", "roadlogger", "tmc"],
    img: { src: "/media/products/adams/hero-stop.webp", w: 1920, h: 1080, alt: "A downtown street seen from a survey vehicle, with a stop sign detected ahead" },
  },
  mpos: {
    needs: ["Counts for regional models and plans", "Evidence for safety action plans", "Data that supports grant applications"],
    services: ["traffic-data-collection", "traffic-intelligence"],
    platforms: ["turnflow"],
    img: { src: "/media/products/turnflow/camera9-source.webp", w: 1920, h: 1080, alt: "An intersection seen from a high traffic camera" },
  },
  "engineering-firms": {
    needs: ["Turning movement counts for traffic impact studies", "Asset extraction from imagery for design projects", "Field data on a tight schedule"],
    services: ["traffic-data-collection", "roadway-data-collection"],
    platforms: ["turnflow", "adams"],
    img: { src: "/media/products/turnflow/zones.webp", w: 1686, h: 948, alt: "Zones drawn on the approaches of an intersection camera for a count" },
  },
};

export default function WhoWeServePage() {
  return (
    <>
      <PhotoHero
        photo={{ src: "/media/site/highway-sign.webp", alt: "Overhead exit signs above a highway approaching a bridge", position: "50% 40%" }}
        section="Who we serve"
        title="Public agencies and the firms that support them"
        lead="Our clients look after roads, intersections and the money that maintains them. Here is what each of them usually comes to us for."
      />

      <section className="bg-white pt-16 text-ink [color-scheme:light] lg:pt-24">
        <div className="wrap">
          <h2 className="t-h2 max-w-[22ch]">Four kinds of client</h2>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-1 bg-white lg:mt-14 lg:grid-cols-4">
          {clients.map((c, i) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} className="group relative isolate flex h-[22rem] items-end overflow-hidden bg-navy sm:h-[30rem] lg:h-[min(36rem,62svh)]">
                <Image
                  src={fit[c.slug].img.src}
                  alt={fit[c.slug].img.alt}
                  fill
                  priority={i < 2}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                <span className="p-5 font-serif text-xl leading-tight font-bold text-white sm:p-7 sm:text-2xl">{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Section tone="mist" labelledBy="fit-title">
        <H2 id="fit-title" className="max-w-[22ch]">
          What each of them comes to us for
        </H2>
        <div className="mt-12 grid gap-px bg-rule md:grid-cols-2">
          {clients.map((c) => {
            const f = fit[c.slug];
            return (
              <article key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-title`} className="scroll-mt-24 bg-mist py-10 md:px-10 md:first:pl-0 md:[&:nth-child(3)]:pl-0">
                <h3 id={`${c.slug}-title`} className="font-serif text-2xl font-bold">
                  {c.name}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-2">{c.line}</p>
                <ul className="mt-6 space-y-2 text-ink">
                  {f.needs.map((n) => (
                    <li key={n} className="border-l-2 border-orange pl-4">
                      {n}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                  {f.services.map((sl) => {
                    const sv = getService(sl);
                    return (
                      <Link key={sl} href={sv.href} className="text-ink-2 underline decoration-orange decoration-2 underline-offset-4 hover:text-ink">
                        {sv.short}
                      </Link>
                    );
                  })}
                  {f.platforms.map((sl) => {
                    const pl = getPlatform(sl);
                    return (
                      <Link key={sl} href={pl.href} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                        {pl.name}
                      </Link>
                    );
                  })}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section labelledBy="proof-title">
        <h2 id="proof-title" className="sr-only">
          What a partner says
        </h2>
        <Testimonial />
        <Partners className="mt-24" />
      </Section>

      <ClosingCta title="Does your organization fit somewhere else?" lead="Tell us what you manage and what you need to know about it. We will tell you honestly whether we can help." />
    </>
  );
}
