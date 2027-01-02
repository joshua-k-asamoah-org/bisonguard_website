import type { Metadata } from "next";
import Image from "next/image";
import { Accordion } from "@/components/site/motion-bits";
import { ConflictPointsFigure, CorridorFigure, LifeCycleFigure } from "@/components/site/intelligence-figures";
import { Button, ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { FaqJsonLd } from "@/components/faq";
import { ServiceJsonLd } from "@/components/json-ld";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";
import { cn } from "@/lib/utils";

const s = getService("traffic-intelligence");

export const metadata: Metadata = {
  title: "Traffic safety and maintenance analysis",
  description:
    "Intersection safety reviews, signal timing and coordination, maintenance prioritization and network performance reporting for transportation agencies.",
  alternates: { canonical: s.href },
};

const inputs = [
  { title: "Pavement condition", text: "Distress and condition scores", edge: "border-l-[#3a7a44]" },
  { title: "Roadway assets", text: "Signs, markings and roadside inventory", edge: "border-l-[#2f5fd0]" },
  { title: "Traffic", text: "Volumes, movements, speeds and delay", edge: "border-l-[#e5c24e]" },
  { title: "Safety", text: "Near misses and crash history", edge: "border-l-[#c04a33]" },
];

const areas = [
  {
    label: "01 · Safety",
    title: "Intersection safety reviews",
    text: "Waiting for crashes to build up before acting is slow and reactive. We analyze intersection video for near misses and conflicts using surrogate safety measures such as time-to-collision and post-encroachment time, then combine them with crash history to find where risk is concentrated and which countermeasures will help most.",
    tags: ["Conflict hotspot maps", "Crash pattern review", "Countermeasure recommendations", "Before-and-after evaluation"],
    figure: <ConflictPointsFigure />,
  },
  {
    label: "02 · Operations",
    title: "Signal timing and coordination",
    text: "Signal timing falls out of step as traffic patterns change. Using measured turning movement counts, we develop cycle lengths, splits and offsets that fit current demand, coordinate signals so traffic moves through a corridor in green bands, and measure delay, stops and travel time before and after the change.",
    tags: ["Time-of-day timing plans", "Corridor progression", "Pedestrian timing review", "Before-and-after evaluation"],
    figure: <CorridorFigure />,
  },
  {
    label: "03 · Investment",
    title: "Maintenance prioritization",
    text: "Condition data shows where your roads are today; deterioration trends show where they are heading. We combine pavement and asset condition with traffic and risk to rank needs, time treatments before roads reach costly failure, and show how different budget levels change network condition over the years ahead.",
    tags: ["Ranked project lists", "Treatment timing", "Budget scenarios", "Capital program support"],
    figure: <LifeCycleFigure />,
  },
  {
    label: "04 · Performance",
    title: "Network performance reporting",
    text: "Dashboards and reports track condition, safety and operations across the network over time, so progress is visible, the effect of every project can be measured, and funding requests are backed by evidence.",
    tags: ["Performance dashboards", "Trend analysis", "Before-and-after studies", "Board-ready summaries"],
    figure: (
      <figure>
        <Image
          src="/media/services/traffic/dash-volume-speed.webp"
          alt="Performance dashboard showing hourly traffic volume, speed over time, and speed, flow and lane utilization summaries"
          width={1504}
          height={921}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="block h-auto w-full border border-rule"
        />
        <figcaption className="mt-2.5 text-sm text-ink-3">Volume, speed, flow and lane use tracked in one dashboard.</figcaption>
      </figure>
    ),
  },
];

const connected = ["Pavement condition surveys", "Roadway asset inventories", "Traffic counts and speeds", "Near-miss and conflict data", "Crash records", "Live camera feeds"];

const steps = [
  { title: "Define the question", text: "We agree on the decision the analysis must support, the network it covers and how success will be measured." },
  { title: "Bring the data together", text: "New field data is combined with the records you already hold, checked and mapped to the same network." },
  { title: "Analyze and prioritize", text: "We identify risks, needs and opportunities, then rank them by impact, urgency and cost." },
  { title: "Report and track", text: "Findings arrive as reports and dashboards, and results are tracked as projects are delivered." },
];

const outputs = [
  { title: "Technical reports", text: "Methods, findings and evidence documented for engineering review." },
  { title: "Prioritized recommendations", text: "Ranked locations and actions, with the reasoning behind each." },
  { title: "Interactive dashboards", text: "Results to explore, filter and share across your team." },
  { title: "GIS layers", text: "Findings mapped for use in your own GIS and asset systems." },
  { title: "Decision summaries", text: "Clear, visual briefings for councils, boards and funding partners." },
];

const faqs = [
  { q: "Can you use data we already have?", a: "Yes. We combine new field data with your existing records, such as crash data, condition histories and asset inventories." },
  { q: "Do we need years of crash data for a safety review?", a: "No. Crash history helps, but near-miss and conflict analysis from video shows where risk is building without waiting for crashes to happen." },
  { q: "Can the analysis follow our local standards?", a: "Yes. Condition indices, design guidance and reporting formats are matched to the practice of each agency and market." },
  { q: "How often can results be updated?", a: "As often as new data arrives. Repeat surveys and continuous camera data keep dashboards and priorities current." },
];

const eyebrow = "font-mono text-xs tracking-[0.22em] uppercase";

export default function TrafficIntelligencePage() {
  return (
    <>
      <ServiceJsonLd service={s} />
      <FaqJsonLd items={faqs} />
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/hero/road-2.webp", alt: "A busy city intersection with turning traffic, seen from directly above", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Transportation intelligence"
        title="Transportation intelligence assessment and analysis"
        lead="Where the risk is, how the network is performing and where the next dollar should go."
        cta={{ label: "Discuss a project", href: "/contact" }}
      />
      {/* /HERO */}

      {/* What it is: four kinds of data in, prioritized decisions out */}
      <Section labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className={`${eyebrow} text-orange-btn`}>Transportation intelligence</p>
            <H2 id="intro-title" className="mt-4">
              Turn transportation data into decisions
            </H2>
            <Lead className="mt-5">{s.overview}</Lead>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/contact">Discuss a project</Button>
              <Button href="#areas" kind="outline-dark">
                See what we analyze
              </Button>
            </div>
          </div>
          <div data-reveal="up" suppressHydrationWarning className="grid gap-5 border border-rule bg-mist p-5 sm:grid-cols-[1fr_auto_minmax(0,11rem)] sm:items-center sm:p-8 lg:col-span-6">
            <ul className="grid gap-2.5">
              {inputs.map((d) => (
                <li key={d.title} className={cn("border border-l-4 border-rule bg-white px-4 py-3.5", d.edge)}>
                  <p className="text-[0.9375rem] font-semibold">{d.title}</p>
                  <p className="text-[0.8125rem] text-ink-3">{d.text}</p>
                </li>
              ))}
            </ul>
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-10 w-10 rotate-90 text-orange-btn sm:rotate-0">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <div className="bg-navy px-5 py-6 text-white">
              <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-orange uppercase">Outcome</p>
              <p className="mt-1.5 font-serif text-xl leading-tight font-bold">Prioritized decisions</p>
              <p className="mt-2 text-[0.8125rem] leading-normal text-white/75">Where to act, what to do and what it will achieve</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Four analyses, text and figure trading sides */}
      <Section tone="mist" id="areas" labelledBy="areas-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="areas-title" className="lg:col-span-6">
            Four ways we analyze your network
          </H2>
          <Lead className="lg:col-span-6">
            Each analysis can stand alone or draw on the others, so a safety finding can shape a timing plan and a condition trend can shape a capital program.
          </Lead>
        </div>
        {areas.map((a, i) => (
          <article key={a.title} className="mt-12 grid gap-10 border-t border-ink/15 pt-12 lg:mt-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-16">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <p className="font-mono text-[0.8125rem] tracking-[0.12em] text-orange-btn-hover uppercase">{a.label}</p>
              <h3 className="mt-4 font-serif text-[1.75rem] leading-[1.15] font-bold lg:text-[2.125rem]">{a.title}</h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{a.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {a.tags.map((t) => (
                  <li key={t} className="border border-rule bg-white px-3 py-1.5 text-[0.8125rem] font-medium text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal="up" suppressHydrationWarning className="min-w-0">
              {a.figure}
            </div>
          </article>
        ))}
      </Section>

      {/* One connected picture */}
      <Section tone="navy" labelledBy="picture-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className={`${eyebrow} text-orange`}>One connected picture</p>
            <H2 id="picture-title" className="mt-4">
              Optimize your transportation data into network intelligence
            </H2>
            <Lead tone="navy" className="mt-5">
              Condition, inventory, traffic and safety data are often collected by different teams at different times. We bring them into one analysis, alongside the
              records your agency already keeps, so decisions reflect the whole network.
            </Lead>
          </div>
          <ul data-reveal="stagger" suppressHydrationWarning className="flex flex-wrap gap-2.5 lg:col-span-6">
            {connected.map((c, i) => (
              <li key={c} style={{ ["--i" as string]: i }} className="border border-line bg-surface px-4 py-3 text-[0.9375rem] font-medium text-white">
                {c}
              </li>
            ))}
            <li style={{ ["--i" as string]: connected.length }} className="border border-orange-btn bg-orange-btn px-4 py-3 text-[0.9375rem] font-medium text-white">
              Your existing agency data
            </li>
          </ul>
        </div>
      </Section>

      {/* Four steps */}
      <Section labelledBy="steps-title">
        <H2 id="steps-title">How an assessment comes together</H2>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={st.title} style={{ ["--i" as string]: i }}>
                <div aria-hidden className="flex items-center gap-2.5">
                  <span className={cn("flex h-10 w-10 flex-none items-center justify-center rounded-full font-mono text-[0.8125rem] text-white", last ? "bg-orange-btn" : "bg-navy")}>
                    0{i + 1}
                  </span>
                  {!last && <span className="flex-auto border-t-2 border-dashed border-rule" />}
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold">{st.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{st.text}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* What you receive */}
      <Section tone="mist" labelledBy="outputs-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="outputs-title" className="lg:col-span-6">
            What you receive
          </H2>
          <Lead className="lg:col-span-6">Outputs built for the people who make and approve transportation decisions, from engineers to elected officials.</Lead>
        </div>
        <ul data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {outputs.map((o, i) => (
            <li key={o.title} style={{ ["--i" as string]: i }} className="border border-t-[3px] border-rule border-t-orange bg-white p-6">
              <h3 className="text-lg leading-snug font-semibold">{o.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.55] text-ink-2">{o.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Questions */}
      <Section labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Common questions</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Make your next decision with the full picture" lead="Tell us the question you need answered, and we will show you what the data can do." />
    </>
  );
}
