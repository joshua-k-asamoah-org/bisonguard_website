"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Parallax, Reveal, ScrollText } from "@/components/motion";
import { ConflictDiagram, LiveDiagram, PciDiagram, TurningDiagram } from "@/components/home/diagrams";
import { approach, clients, services, type Service } from "@/content/services";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

/* ------------------------------------------------------------------------ */
/* About: what the company is, in one statement, and where it comes from   */

export function HomeAbout() {
  const facts = [
    { k: "Headquarters", v: "Fargo, North Dakota" },
    { k: "Origin", v: "SMART Lab, North Dakota State University" },
    { k: "Expertise", v: "Pavement, roadway assets, traffic and safety" },
    { k: "Platforms", v: "AdAMS, RoadLogger and the Traffic Management Control System" },
  ];
  return (
    <section className="section bg-bg" aria-labelledby="about-title">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal y={12}>
              <Eyebrow>About InfiniCity Labs</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="about-title" className="t-h3 mt-5 max-w-[18ch] text-fg">
                A smart infrastructure company, spun out of applied research.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <ScrollText
              as="p"
              text="We help transportation agencies spend less time in the field, keep asset records current and direct maintenance budgets where they matter most."
              className="font-display text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.03em] text-fg sm:text-[2.5rem] lg:text-[3rem]"
            />
            <Reveal delay={0.1} className="mt-10 max-w-[60ch] text-[1.0625rem] leading-relaxed text-fg-2">
              <p>
                Our work is grounded in applied research in computer vision and transportation engineering. We hold ourselves to accurate,
                verifiable data and to recommendations our clients can stand behind, because better information leads to better roads.
              </p>
            </Reveal>
          </div>
        </div>

        <dl className="mt-16 grid border-t border-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              key={f.k}
              delay={i * 0.07}
              className={cn("border-b border-line py-7 pr-6 lg:border-b-0", i > 0 && "lg:border-l lg:pl-8", i % 2 === 1 && "sm:max-lg:border-l sm:max-lg:pl-6")}
            >
              <dt className="text-[0.8125rem] text-fg-3">{f.k}</dt>
              <dd className="mt-2 font-display text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-fg">{f.v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Services: one full row each, photo with a live diagram, and the detail   */

const DIAGRAMS: Record<Service["diagram"], () => React.ReactElement> = {
  pci: PciDiagram,
  turning: TurningDiagram,
  conflict: ConflictDiagram,
  live: LiveDiagram,
};

function ServiceRow({ s, i }: { s: Service; i: number }) {
  const flip = i % 2 === 1;
  const Diagram = DIAGRAMS[s.diagram];
  return (
    <article id={`service-${s.slug}`} className="scroll-mt-28 border-t border-line py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={cn("relative self-start lg:sticky lg:top-28 lg:col-span-7", flip && "lg:order-2")}>
          <Reveal y={40}>
            <Parallax className="aspect-[4/3] bg-surface-2 lg:aspect-[6/5]" amount={8}>
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: s.image.position }} />
            </Parallax>
          </Reveal>
          <Reveal
            delay={0.2}
            y={30}
            className={cn(
              "relative z-10 -mt-24 ml-auto w-[88%] max-w-[23rem] sm:-mt-40 lg:absolute lg:-bottom-12 lg:mt-0",
              flip ? "lg:-left-8 lg:ml-0" : "lg:-right-8",
            )}
          >
            <Diagram />
          </Reveal>
        </div>

        <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
          <Reveal y={12}>
            <p className="text-[0.8125rem] font-medium text-primary">{s.short}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="mt-4 font-display text-[clamp(1.875rem,1.3rem+1.4vw,2.625rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-fg">{s.title}</h3>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 text-[1.0625rem] leading-relaxed text-fg-2">
            <p>{s.body}</p>
          </Reveal>

          <div className="mt-10 space-y-8">
            {s.groups.map((g, gi) => (
              <Reveal key={g.title} delay={0.12 + gi * 0.06}>
                {s.groups.length > 1 && <p className="mb-3 font-display text-[1.0625rem] font-semibold text-fg">{g.title}</p>}
                <ul className="divide-y divide-line border-y border-line">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 py-3 text-[0.9375rem] leading-snug text-fg-2">
                      <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-8 bg-surface p-5">
            <p className="text-[0.8125rem] font-semibold text-fg">Deliverables</p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg-2">{s.deliverables}</p>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export function HomeServices() {
  return (
    <section id="services" className="section scroll-mt-20 bg-bg pt-0 lg:pt-0" aria-labelledby="services-title">
      <div className="wrap">
        <div className="grid gap-8 border-t border-line pt-16 lg:grid-cols-12 lg:items-end lg:pt-24">
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <Eyebrow>What we do</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="services-title" className="t-h1 mt-5 max-w-[16ch] text-fg">
                Roadway data and engineering services
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="t-lead max-w-[44ch] text-fg-2 lg:col-span-5">
            <p>Four service lines that cover the asset lifecycle, from field collection to engineering analysis. Engage us for a single survey or a complete network program.</p>
          </Reveal>
        </div>

        {/* Quick index */}
        <Reveal delay={0.1} className="mt-12 grid grid-cols-2 gap-px bg-line lg:mt-16 lg:grid-cols-4">
          {services.map((s) => (
            <Link key={s.slug} href={`#service-${s.slug}`} className="group flex items-center justify-between gap-4 bg-bg py-5 pr-4 text-[0.9375rem] font-medium text-fg hover:text-primary">
              <span className="link">{s.short}</span>
              <span className="arrow text-fg-3 group-hover:text-primary" aria-hidden>
                ↓
              </span>
            </Link>
          ))}
        </Reveal>

        <div className="mt-8">
          {services.map((s, i) => (
            <ServiceRow key={s.slug} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Approach: four steps joined by a lane line that paints as you scroll     */

export function HomeApproach() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const width = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section className="section theme-soft bg-bg" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <Eyebrow>Our approach</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="approach-title" className="t-h2 mt-5 max-w-[16ch] text-fg">
                A structured, four-step engagement
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="t-lead max-w-[42ch] text-fg-2 lg:col-span-5">
            <p>Every engagement follows the same path from scope to delivery, and an engineer checks the data at every step.</p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 lg:mt-24">
          {/* The lane line: a dashed road marking behind, painted orange as you scroll */}
          <div aria-hidden className="absolute top-[1.375rem] right-0 left-0 hidden h-[3px] lg:block">
            <div className="lane-dash absolute inset-0 opacity-30" />
            <motion.div className="lane-dash lane-dash-on absolute inset-y-0 left-0" style={{ width: reduce ? "100%" : width }} />
          </div>

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.1} className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-line bg-bg font-display text-[0.9375rem] font-semibold text-fg">
                  {i + 1}
                </span>
                <h3 className="mt-7 font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-fg">{a.title}</h3>
                <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-fg-2">{a.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Platforms: the dark-blue band, with the software behind the services     */

const platforms = [
  {
    name: "AdAMS",
    full: "Advanced Asset and Infrastructure Management System",
    text: "Pavement condition, asset inventories, field recordings and work orders on one map, synchronized in real time.",
    points: ["Road condition, asset inventory and maintenance modules", "Data from RoadLogger and vehicle-mounted collection", "User roles, team collaboration and API integration"],
    image: { src: "/media/site/adams-map.webp", alt: "The AdAMS map with detected signs and road segments across Fargo" },
    href: "/products/adams",
  },
  {
    name: "TMC",
    full: "Traffic Management Control System",
    text: "Live and recorded camera feeds processed to monitor intersections, automate traffic studies and detect safety events.",
    points: ["Live and recorded video analytics", "Automated turning movement counts and studies", "Safety event detection and review"],
    image: { src: "/media/products/tmc/card-analysis.webp", alt: "A TMC analysis screen with a highway camera and traffic measures" },
    href: "/products/traffic-management",
  },
  {
    name: "RoadLogger",
    full: "Mobile data collection",
    text: "A smartphone becomes a survey instrument. Field reports become trackable cases in the Road Operation Center.",
    points: ["Video, GPS and motion-sensor capture", "Defect and asset reporting from the field", "Cloud sync and a severity-ranked action queue"],
    image: { src: "/media/products/roadlogger/card.webp", alt: "The RoadLogger operations view with field cases on a map" },
    href: "/products/roadlogger",
  },
];

export function HomePlatforms() {
  return (
    <section className="theme-dark section relative overflow-clip bg-bg" aria-labelledby="platforms-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <Eyebrow>Technology platforms</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="platforms-title" className="t-h1 mt-5 max-w-[14ch] text-fg">
                Proprietary platforms, available to your agency.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="t-lead max-w-[42ch] text-fg-2 lg:col-span-5">
            <p>The platforms that power our services are also available to agencies that want to run studies and manage infrastructure in-house.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px bg-line lg:mt-20 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} className="group flex flex-col bg-bg">
              <Link href={p.href} className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-clip bg-surface">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover object-left-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(18_21_27/0.6),transparent_55%)]" />
                </div>
                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <p className="text-[0.8125rem] text-fg-3">{p.full}</p>
                  <h3 className="mt-2 font-display text-[2rem] leading-none font-semibold tracking-[-0.03em] text-fg">{p.name}</h3>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-2">{p.text}</p>
                  <ul className="mt-6 space-y-2 text-[0.875rem] text-fg-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="mt-[0.5rem] h-1 w-1 shrink-0 bg-primary" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.875rem] font-semibold text-primary">
                    <span className="link">Learn more about {p.name}</span>
                    <span className="arrow" aria-hidden>
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Clients                                                                  */

export function HomeClients() {
  return (
    <section className="section bg-bg" aria-labelledby="clients-title">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={12}>
            <Eyebrow>Clients</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="clients-title" className="t-h2 mt-5 max-w-[14ch] text-fg">
              Serving public agencies and the firms that support them.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-10 hidden aspect-[4/3] overflow-clip lg:block">
            <Image src="/media/site/plans.webp" alt="Two engineers reviewing roadway plans at a table" fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>
        <ul className="lg:col-span-7">
          {clients.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="group border-t border-line py-8 last:border-b lg:py-10">
              <div className="grid gap-3 sm:grid-cols-[1fr_1.2fr] sm:gap-10">
                <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.025em] text-fg transition-colors duration-300 group-hover:text-primary sm:text-[1.75rem]">
                  {c.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-fg-2 sm:pt-1.5">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Closing call to action, over the survey footage                          */

export function HomeCta() {
  const reduce = useReducedMotion();
  return (
    <section className="theme-dark relative isolate overflow-clip bg-deep" aria-labelledby="cta-title">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/media/video/fargo-drive.mp4"
        poster="/media/video/fargo-drive-poster.jpg"
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#12151b]/80" />
      <div className="wrap py-24 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.h2
              id="cta-title"
              className="t-display max-w-[14ch] text-white"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: EASE }}
            >
              Ready to start your next project?
            </motion.h2>
            <Reveal delay={0.15} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80">
              <p>Contact our team to discuss your network, schedule and data needs.</p>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <Link href="/contact" className="btn btn-primary">
              Request a proposal
            </Link>
            <Link href="/contact?topic=demo" className="btn btn-ghost">
              Schedule a platform demo
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
