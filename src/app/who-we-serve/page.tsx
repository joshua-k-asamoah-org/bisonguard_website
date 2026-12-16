import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { ClosingCta, H2, Lead, PageOpening, Section } from "@/components/site/ui";
import { getPlatform, getService } from "@/content/catalog";
import { clients } from "@/content/company";
import { Partners, Testimonial } from "@/components/site/proof";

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
    img: { src: "/media/products/adams/iri-map.webp", w: 1719, h: 864, alt: "Surveyed road segments coloured by condition on the AdAMS map" },
  },
  "local-agencies": {
    needs: ["A pavement management plan the council can follow", "A sign inventory with MUTCD codes", "Safer intersections and a way to run daily road operations"],
    services: ["roadway-data-collection", "traffic-intelligence", "traffic-management"],
    platforms: ["adams", "roadlogger", "tmc"],
    img: { src: "/images/real/adams-assets-map-fargo.webp", w: 1293, h: 714, alt: "The AdAMS assets map of Fargo with sign markers and a sign record open" },
  },
  mpos: {
    needs: ["Counts for regional models and plans", "Evidence for safety action plans", "Data that supports grant applications"],
    services: ["traffic-data-collection", "traffic-intelligence"],
    platforms: ["turnflow"],
    img: { src: "/media/products/turnflow/analysis.webp", w: 1235, h: 867, alt: "Movement volumes and a path diagram for an intersection in Turnflow" },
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
      <PageOpening
        title="Public agencies and the firms that support them"
        lead="Our clients look after roads, intersections and the money that maintains them. Here is what each of them usually comes to us for."
        aside={
          <ul className="border-t border-white/15">
            {clients.map((c) => (
              <li key={c.slug} className="border-b border-white/15">
                <a href={`#${c.slug}`} className="flex min-h-14 items-center justify-between gap-4 text-[1.0625rem] font-semibold hover:text-white/80">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        }
      />

      {clients.map((c, i) => {
        const f = fit[c.slug];
        return (
          <Section key={c.slug} id={c.slug} tone={i % 2 === 0 ? "white" : "mist"} labelledBy={`${c.slug}-title`} className="scroll-mt-20">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <H2 id={`${c.slug}-title`}>{c.name}</H2>
                  <Lead className="mt-5">{c.line}</Lead>
                  <h3 className="mt-10 text-sm font-semibold text-ink">What they usually need</h3>
                  <ul className="mt-3 space-y-2 text-ink-2">
                    {f.needs.map((n) => (
                      <li key={n} className="border-b border-rule pb-2">
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  <Image src={f.img.src} alt={f.img.alt} width={f.img.w} height={f.img.h} className="h-auto w-full border border-rule" sizes="(min-width: 1024px) 55vw, 100vw" />
                  <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-semibold text-ink">Services</dt>
                      <dd className="mt-2 space-y-1">
                        {f.services.map((s) => {
                          const sv = getService(s);
                          return (
                            <Link key={s} href={sv.href} className="block py-1 text-ink-2 underline decoration-orange decoration-2 underline-offset-4 hover:text-ink">
                              {sv.short}
                            </Link>
                          );
                        })}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-ink">Platforms</dt>
                      <dd className="mt-2 space-y-1">
                        {f.platforms.map((s) => {
                          const pl = getPlatform(s);
                          return (
                            <Link key={s} href={pl.href} className="block py-1 text-ink-2 underline decoration-orange decoration-2 underline-offset-4 hover:text-ink">
                              {pl.name}
                            </Link>
                          );
                        })}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </Section>
        );
      })}

      <Section labelledBy="proof-title">
        <h2 id="proof-title" className="sr-only">
          What a partner says, and who we work with
        </h2>
        <Testimonial />
        <Partners className="mt-24" />
      </Section>

      <ClosingCta title="Does your organization fit somewhere else?" lead="Tell us what you manage and what you need to know about it. We will tell you honestly whether we can help." />
    </>
  );
}
