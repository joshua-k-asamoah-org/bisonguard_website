import Hero from "@/components/home/hero";
import { PlatformTabs } from "@/components/site/platform-tabs";
import { DeskAndPhone, real } from "@/components/site/devices";
import { Accordion } from "@/components/site/motion-bits";
import { Testimonials } from "@/components/site/proof";
import { Reveal } from "@/components/motion";
import Link from "next/link";
import { ClosingCta, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { services } from "@/content/catalog";
import { ReasonIcon, ServiceIcon, type ReasonIconName } from "@/components/site/service-icons";
import { approach, clients } from "@/content/company";



const faqs = [
  {
    q: "What data do you collect?",
    a: "Pavement condition and surface distress, roadway assets such as signs, markings, signals, guardrails, curb ramps, sidewalks, streetlights and storm drains, and traffic data: turning movement counts, vehicle classes, pedestrian and bicycle volumes, speed, travel time, delay and queues.",
  },
  {
    q: "Do we need a special survey vehicle?",
    a: "No. We can drive the network with a mounted camera, or your crews can collect with RoadLogger on an ordinary smartphone during the drives they already make.",
  },
  {
    q: "Can you use the traffic cameras we already have?",
    a: "Yes. We count from existing agency cameras where the view covers the approaches you need. Where it does not, we put up temporary cameras for the study period.",
  },
  {
    q: "How do you check what the AI produces?",
    a: "Every result is reviewed before delivery. Trained reviewers check each detection and engineers review ratings and counts. Anything that cannot be confirmed is corrected or left out.",
  },
  {
    q: "Which standards do you follow?",
    a: "Pavement distress is rated in line with ASTM D6433 to produce a Pavement Condition Index. Signs are coded to the MUTCD. Vehicles are classified with the FHWA 13-category scheme.",
  },
  {
    q: "What do we receive at the end?",
    a: "Depending on the service: PCI by segment, condition maps, asset inventories with reference imagery, count summaries, annotated video, technical memoranda and reports. Spatial data comes as GIS-ready layers for the systems you already use.",
  },
  {
    q: "Can our staff use the platforms themselves?",
    a: "Yes. AdAMS, TMC, RoadLogger and Turnflow are available to agencies that want to run studies and manage their network in-house. We can also run them for you.",
  },
  {
    q: "What are your office hours?",
    a: "Monday to Friday, 8:00 AM to 5:00 PM Central.",
  },
];

/** The questions section is hidden on the home page for now. Set to true to show it again. */
const SHOW_FAQ = false;

const reasons: { icon: ReasonIconName; title: string; text: string }[] = [
  {
    icon: "reviewed",
    title: "Reviewed by engineers",
    text: "Every detection, rating and count is checked by a trained reviewer or an engineer before it is delivered.",
  },
  {
    icon: "standards",
    title: "Built on the standards you use",
    text: "Pavement is rated in line with ASTM D6433, signs are coded to the MUTCD and vehicles are classified in the 13 FHWA classes.",
  },
  {
    icon: "phone",
    title: "No special survey vehicle",
    text: "A mounted camera, a crew's smartphone running RoadLogger or your existing traffic cameras collect the data.",
  },
  {
    icon: "evidence",
    title: "Evidence behind every number",
    text: "Each result links to the video frame or clip it came from, so any figure can be checked before it is shared.",
  },
  {
    icon: "layers",
    title: "GIS-ready deliverables",
    text: "Condition maps, asset inventories and counts arrive as layers and reports for the systems you already use.",
  },
  {
    icon: "service",
    title: "A service or your own software",
    text: "We can run the study for you, or your staff can use AdAMS, TMC, RoadLogger and Turnflow in-house.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services */}
      <Section tone="mist" labelledBy="services-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="services-title">Four services, from the field to the engineering report</H2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08} className="h-full">
              <article className="group lift relative flex h-full flex-col border border-rule bg-white p-7 sm:p-9">
                <ServiceIcon slug={s.slug} className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
                <h3 className="mt-7 text-[1.375rem] leading-snug font-medium tracking-[-0.01em] text-ink">
                  <Link href={s.href} className="outline-none after:absolute after:inset-0 group-hover:underline focus-visible:underline underline-offset-4">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-ink-2 sm:text-base">{s.summary}</p>
                <Ticks items={s.covers} className="mt-5" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How a project runs */}
      <Section tone="white" labelledBy="steps-title">
        <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">Our approach</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <H2 id="steps-title" className="max-w-[18ch]">
            A structured, four-step engagement.
          </H2>
          <TextLink href="/approach">Our approach</TextLink>
        </div>
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((s, i) => {
            const last = i === approach.length - 1;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-sm text-white bg-navy`}
                  >
                    0{i + 1}
                  </span>
                  {!last && <span aria-hidden className="hidden flex-1 border-t border-dashed border-ink/30 lg:block" />}
                </div>
                <h3 className="mt-7 text-[1.25rem] leading-snug font-medium text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </Section>

      {/* Platforms */}
      <Section tone="mist" labelledBy="platforms-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="platforms-title" className="lg:col-span-7">
            The platforms behind the work, available to your agency
          </H2>
          <Lead className="lg:col-span-5">
            The same software that powers our services is available to agencies that want to run studies and manage their network in-house.
          </Lead>
        </div>
        <div className="mt-12">
          <PlatformTabs />
        </div>
      </Section>

      {/* Who we are, with a real screen of the work */}
      <Section tone="navy" labelledBy="intro-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <H2 id="intro-title" className="lg:col-span-7">
            We turn field data into maintenance and operations decisions you can defend
          </H2>
          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] leading-relaxed text-white/80">
              Pavement surveys, asset inventories, traffic studies and safety assessments arrive with the imagery and the method behind every number. A crew&apos;s phone
              reports a defect, and it lands on the Road Operation Center map as a case.
            </p>
            <TextLink href="/about" tone="navy" className="mt-6">
              About InfiniCity Labs
            </TextLink>
          </div>
        </div>
        <DeskAndPhone shot={real.roc} phoneAt="right" className="mt-14 lg:mt-16" />
      </Section>

      {/* Who we serve */}
      <Section tone="white" labelledBy="clients-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <H2 id="clients-title">Serving public agencies and the firms that support them</H2>
          </div>
          <ul className="border-t border-rule lg:col-span-8">
            {clients.map((c) => (
              <li key={c.name} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <h3 className="text-[1.125rem] font-medium text-ink">{c.name}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-2 sm:text-base">{c.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Why choose us */}
      <Section tone="navy" labelledBy="why-title">
        <p className="font-mono text-xs tracking-[0.22em] text-white/60 uppercase">Why choose us</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="why-title" className="lg:col-span-6">
            Why InfiniCity Labs delivers excellence
          </H2>
          <Lead tone="navy" className="lg:col-span-5 lg:col-start-8">
            Research-driven engineering, software we build ourselves and a person checking every result. That is how field data becomes numbers an agency can act
            on.
          </Lead>
        </div>
        <ul className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 3) * 0.06} className="group bg-navy p-7 transition-colors duration-300 hover:bg-navy-2 sm:p-9">
              <ReasonIcon name={r.icon} className="h-16 w-16 text-white" />
              <h3 className="mt-7 text-[1.1875rem] font-medium">{r.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Testimonials />

      {/* Questions: hidden for now, see SHOW_FAQ above */}
      {SHOW_FAQ && (
        <Section tone="mist" labelledBy="faq-title">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <H2 id="faq-title">Questions agencies ask us</H2>
              <TextLink href="/faq" className="mt-8">
                More questions
              </TextLink>
            </div>
            <Accordion items={faqs} className="lg:col-span-8" />
          </div>
        </Section>
      )}

      <ClosingCta />
    </>
  );
}
