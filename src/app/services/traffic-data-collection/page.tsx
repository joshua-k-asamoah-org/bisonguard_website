import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { DashboardViews, type DashboardView } from "@/components/site/dashboard-views";
import { Button, ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { FaqJsonLd } from "@/components/faq";
import { ServiceJsonLd } from "@/components/json-ld";
import { getService } from "@/content/catalog";
import { LoopVideo } from "@/components/site/loop-video";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("traffic-data-collection");

export const metadata: Metadata = {
  title: "Traffic data collection and turning counts",
  description:
    "Turning movement counts, vehicle classification, pedestrian and bicycle volumes, speeds and queues from video, delivered in an interactive dashboard.",
  alternates: { canonical: s.href },
};

const steps = [
  {
    n: "01",
    label: "Capture",
    title: "Video from the right vantage point",
    text: "We use existing intersection or corridor cameras where they cover the site, or deploy a temporary setup where coverage is limited or missing. Studies can run for a single peak period or continuously across several days.",
  },
  {
    n: "02",
    label: "Process",
    title: "Detected, classified and tracked",
    text: "Computer vision follows each vehicle, pedestrian and cyclist through the scene, assigns its class and records the path it takes, its speed and when it stops.",
  },
  {
    n: "03",
    label: "Deliver",
    title: "Ready for analysis",
    text: "Results arrive in an interactive dashboard, as count tables in standard intervals and as annotated video, so every number can be traced back to the footage it came from.",
  },
];

const studies = [
  {
    title: "Turning movement counts",
    text: "Vehicles counted by approach and movement (left, through, right and U-turn), classified by type, in standard intervals. Also known as junction turning counts.",
    use: "signal timing, intersection design, capacity analysis and development impact assessments.",
  },
  {
    title: "Classified vehicle counts",
    text: "Traffic volume broken down by vehicle class, from cars and vans to buses and heavy goods vehicles, using the classification scheme your agency follows.",
    use: "pavement design and loading, freight planning and network monitoring.",
  },
  {
    title: "Volume and flow profiles",
    text: "Hourly and daily volumes, peak hours, directional split and flow rate, showing how demand at a site rises and falls through the day.",
    use: "transport planning, model calibration and demand forecasting.",
  },
  {
    title: "Speed studies",
    text: "Average and 85th percentile speeds, full speed distributions and compliance with the posted limit, reported by direction and time of day.",
    use: "speed limit reviews, traffic calming and enforcement planning.",
  },
  {
    title: "Pedestrian and cyclist counts",
    text: "People walking and cycling, counted by crosswalk, footway or cycle facility and by direction of travel.",
    use: "active travel planning, crossing provision and vulnerable road user safety.",
  },
  {
    title: "Queue length and delay",
    text: "Queue lengths by approach and the time vehicles spend stopped, measured through each signal cycle or across the study period.",
    use: "signal optimization, capacity improvements and before-and-after evaluation.",
  },
  {
    title: "Lane utilization",
    text: "The share of traffic using each lane, by direction and time period, revealing imbalance and underused capacity.",
    use: "lane allocation, merge and weaving design, and work zone planning.",
  },
  {
    title: "Custom observations",
    text: "Headways, gaps, saturation flow and other measures scoped to the questions your project needs answered.",
    use: "research studies, capacity modeling and specialist design work.",
  },
];

const measures = [
  { name: "Traffic volume", note: "Vehicles per interval, hour or day, by movement and direction." },
  { name: "Peak hour", note: "The busiest continuous hour, and the volume it carries." },
  { name: "Peak hour factor", note: "How evenly traffic is spread across the peak hour." },
  { name: "Flow rate", note: "Vehicles per hour, by lane, approach or direction." },
  { name: "Directional split", note: "The share of traffic traveling in each direction." },
  { name: "Vehicle mix", note: "The share of each vehicle class in the traffic stream." },
  { name: "Average speed", note: "Mean speed by direction, lane and time of day." },
  { name: "85th percentile speed", note: "The speed at or below which 85% of drivers travel." },
  { name: "Speed compliance", note: "The share of vehicles traveling at or below the limit." },
  { name: "Queue length", note: "The longest and average queue on each approach." },
  { name: "Delay", note: "Time spent stopped or slowed while passing through." },
  { name: "Lane utilization", note: "The share of traffic carried by each lane." },
];

const views: DashboardView[] = [
  {
    label: "Turning movements",
    src: "/media/services/traffic/dash-turning-movements.webp",
    width: 1978,
    height: 640,
    alt: "Turning movement count view with colored vehicle paths drawn over intersection footage and a table of left, through and right counts for each approach",
    caption: "Every counted path drawn over the original footage, beside the count table by approach.",
  },
  {
    label: "Movement analysis",
    src: "/media/services/traffic/dash-movement-analysis.webp",
    width: 1222,
    height: 622,
    alt: "Count analysis with a bar for each of the twelve movements and totals by vehicle class",
    caption: "All twelve movements at a glance, with the busiest approach and peak movements called out.",
  },
  {
    label: "Detection and classes",
    src: "/media/services/traffic/dash-detection-classes.webp",
    width: 1509,
    height: 657,
    alt: "Corridor video with detected vehicles boxed and labeled, beside a vehicle classification chart",
    caption: "Vehicles detected and classified on a multi-lane corridor.",
  },
  {
    label: "Volume and speed",
    src: "/media/services/traffic/dash-volume-speed.webp",
    width: 1504,
    height: 921,
    alt: "Traffic dashboard showing hourly traffic volume, speed over time, and speed, flow and lane utilization summaries",
    caption: "Volume, speed, flow and lane utilization from a single study.",
  },
];

const features = [
  {
    label: "Analytics",
    title: "Understand demand at a glance",
    text: "Peak hours, movement counts, vehicle mix, speed profiles, lane use and trends over time, with filtering, charting and reporting tools built in.",
  },
  {
    label: "Video explorer",
    title: "See the traffic behind the numbers",
    text: "Play the annotated footage, follow every counted path through the intersection, isolate a single approach and watch detections build in live tracking.",
  },
];

const benefits = [
  { name: "Nothing to install", note: "Runs in a web browser on desktop or tablet, with no special software." },
  { name: "Every number linked to video", note: "Move from any count, speed or queue reading to the annotated footage behind it." },
  { name: "Filters that fit the question", note: "Narrow results by time of day, approach, movement, direction and vehicle class." },
  { name: "Side-by-side comparison", note: "Compare sites, corridors and before-and-after periods to see what changed." },
  { name: "All sites on one map", note: "See every study location and its results on an interactive map of your network." },
  { name: "Results as soon as they are ready", note: "Deliverables appear in the dashboard when processing finishes, without waiting for a report." },
  { name: "One view for everyone", note: "Share the same dashboard with colleagues, consultants and decision makers." },
  { name: "Exports for every workflow", note: "Download charts, count tables and summaries for reports, traffic models and GIS." },
];

const users = [
  "National and state road agencies",
  "Cities and municipalities",
  "Counties and regional authorities",
  "Metropolitan planning organizations",
  "Engineering consultants",
  "Developers and their transport advisors",
  "Universities and research teams",
];

const reasons = [
  { title: "A record you can revisit", text: "The footage stays with the data, so unusual results can be checked against what actually happened on the road." },
  { title: "One recording, many studies", text: "Counts, speeds, queues and lane use can all come from the same video, and new questions can be answered later without returning to site." },
  { title: "Safer for field teams", text: "Cameras are set up beside the road, with no equipment laid across live lanes and no staff standing in traffic." },
  { title: "Every road user in one view", text: "Vehicles, pedestrians and cyclists are captured together, including the interactions between them." },
  { title: "Coverage that fits the question", text: "From a single peak period to continuous multi-day collection, without the fatigue limits of manual counting." },
  { title: "More from existing cameras", text: "Where an agency already has cameras in place, they can become a source of planning-grade traffic data." },
];

const deliverables = [
  { name: "Interactive dashboard", note: "Explore results online and share them with your team." },
  { name: "Count tables", note: "Standard intervals and vehicle classes, exported to spreadsheet formats." },
  { name: "Annotated video", note: "Footage with every detected road user labeled." },
  { name: "Summary report", note: "Key findings, charts and peak-period summaries for each site." },
];

const faqs = [
  { q: "Can you use the cameras we already have?", a: "Yes, where they give a clear view of the movements to be counted. Where coverage is limited or missing, we deploy a temporary setup for the study." },
  { q: "How long can a study run?", a: "The length is set by the scope, from a single peak period to continuous collection across several days." },
  { q: "Which vehicle classes do you report?", a: "We report against the classification scheme used in your market, or a simplified set of classes if that suits the project better." },
  { q: "How do we receive the data?", a: "Through an interactive dashboard, with count tables, annotated video and a summary report available to download." },
  { q: "Do you work outside the United States?", a: "Yes. Count intervals, vehicle classes and units are set to match the practice of each market." },
];

const eyebrow = "font-mono text-xs tracking-[0.22em] uppercase";

export default function TrafficDataPage() {
  return (
    <>
      <ServiceJsonLd service={s} />
      <FaqJsonLd items={faqs} />
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/hero/road-1.webp", alt: "A signalized intersection with crosswalks and turning lanes, seen from above", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Traffic data"
        title="Traffic data collection"
        lead="Turning movements, vehicle classes, pedestrians, bicycles, speed and queues. Counted from video, with every number traceable to the footage."
        cta={{ label: "Plan a traffic study", href: "/contact" }}
      />
      {/* /HERO */}

      {/* What the service is, the live tracking video and the three steps */}
      <Section labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className={`${eyebrow} text-orange-btn`}>Traffic data collection</p>
            <H2 id="intro-title" className="mt-4">
              Every movement counted, every road user classified
            </H2>
            <Lead className="mt-5">
              Our automated workflow turns video into detailed traffic data for intersections and corridors, from cameras already in place or setups deployed for the
              study. Every road user is detected, classified and tracked automatically, with no manual counting, producing turning movement counts, vehicle
              classification, pedestrian and bicycle volumes, speeds, delay and queue lengths. Results are generated in standard count intervals and vehicle classes
              that match the local practice of each market.
            </Lead>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/contact">Plan a traffic study</Button>
              <Button href="#studies" kind="outline-dark">
                See study types
              </Button>
            </div>
          </div>
          <figure data-reveal="up" suppressHydrationWarning className="lg:col-span-6">
            <LoopVideo
              src="/media/services/traffic/live-tracking.mp4"
              poster="/media/services/traffic/live-tracking-poster.jpg"
              width={1280}
              height={608}
              label="Intersection video with each tracked vehicle boxed and a live count panel of confirmed passages by movement and vehicle class"
              className="block h-auto w-full border border-rule bg-[#0b0f1a]"
            />
            <figcaption className="mt-2.5 text-sm text-ink-3">
              Live tracking: each vehicle is followed through the intersection and counted once, by movement and vehicle class.
            </figcaption>
          </figure>
        </div>

        <ol data-reveal="stagger" suppressHydrationWarning className="mt-16 grid border-t border-rule md:grid-cols-3 lg:mt-20">
          {steps.map((st, i) => (
            <li
              key={st.n}
              style={{ ["--i" as string]: i }}
              className={`py-8 ${i > 0 ? "border-t border-rule md:border-t-0 md:border-l md:pl-8" : ""} ${i < steps.length - 1 ? "md:pr-8" : ""}`}
            >
              <p className="font-mono text-[0.8125rem] text-orange-btn uppercase">
                {st.n} · {st.label}
              </p>
              <h3 className="mt-2.5 font-serif text-[1.375rem] leading-tight font-bold">{st.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Studies */}
      <Section tone="mist" id="studies" labelledBy="studies-title" className="scroll-mt-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="studies-title" className="lg:col-span-6">
            Studies we deliver
          </H2>
          <Lead className="lg:col-span-6">
            One recording can support several study types, so a single deployment often answers more than one question about a site.
          </Lead>
        </div>
        <div data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((st, i) => (
            <article key={st.title} style={{ ["--i" as string]: i }} className="lift flex flex-col border border-rule bg-white p-8">
              <h3 className="font-serif text-[1.3125rem] leading-tight font-bold">{st.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{st.text}</p>
              <div className="mt-auto pt-4">
                <p className="border-t border-rule pt-3 text-sm leading-relaxed text-ink">
                  <span className="font-semibold">Used for:</span> {st.use}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Measures */}
      <Section labelledBy="measures-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="measures-title" className="lg:col-span-6">
            What we measure
          </H2>
          <Lead className="lg:col-span-6">The measures engineers and planners rely on, calculated consistently from every study.</Lead>
        </div>
        <dl className="mt-10 grid border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((m) => (
            <div key={m.name} className="border-r border-b border-rule p-6">
              <dt className="text-[1.0625rem] font-semibold text-ink">{m.name}</dt>
              <dd className="mt-1.5 text-sm leading-[1.55] text-ink-2">{m.note}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Dashboard */}
      <Section tone="navy" labelledBy="dash-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className={`${eyebrow} text-orange`}>Interactive dashboards</p>
            <H2 id="dash-title" className="mt-4">
              Explore your traffic data
            </H2>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <Lead tone="navy">
              Every study is delivered to an interactive, browser-based dashboard rather than a static report. Volumes, turning movements, vehicle classes, speeds and
              queues sit in one place, ready to filter, compare and share.
            </Lead>
            <Lead tone="navy">
              Each result stays connected to its source. Open the annotated footage behind any number, watch the counted paths over the original video, and check
              exactly how a figure was reached.
            </Lead>
          </div>
        </div>

        <DashboardViews views={views} className="mt-14" />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {features.map((f) => (
            <div key={f.label} className="border border-line bg-surface p-8">
              <p className={`${eyebrow} text-orange`}>{f.label}</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight font-bold text-white">{f.title}</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/70">{f.text}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-14 font-serif text-[1.75rem] font-normal text-white">Key benefits</h3>
        <dl className="mt-7 grid gap-x-9 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.name} className="border-t border-line pt-4">
              <dt className="text-[1.0625rem] font-semibold text-white">{b.name}</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-[1.55] text-white/70">{b.note}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-8 border-t border-line pt-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-serif text-[1.75rem] font-normal text-white">Built for better decisions</h3>
            <p className="mt-3.5 text-[1.0625rem] leading-relaxed text-white/70">
              Clear, shareable traffic intelligence helps teams spot problems earlier, justify investment and track the effect of every change they make. The dashboard
              makes engineering-grade data usable for engineers, planners, managers and elected decision makers alike.
            </p>
          </div>
          <div>
            <p className={`${eyebrow} text-orange`}>Who uses it</p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {users.map((u) => (
                <li key={u} className="border border-line px-3.5 py-2 text-sm font-medium text-white/85">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-line bg-surface px-7 py-8 sm:px-10 sm:py-9">
          <div className="min-w-0 flex-[1_1_26rem]">
            <p className="font-serif text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight text-white">See it. Understand it. Act on it.</p>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-white/70">Everything from a traffic study, in one platform your whole team can use.</p>
          </div>
          <Button href="/request-a-demo">Request a demo</Button>
        </div>
      </Section>

      {/* Why video */}
      <Section labelledBy="why-title">
        <H2 id="why-title">Why video-based collection</H2>
        <div data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.title} style={{ ["--i" as string]: i }} className="border-t-[3px] border-orange pt-[1.125rem]">
              <h3 className="text-[1.1875rem] font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Where the data goes */}
      <Section tone="mist" labelledBy="goes-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <H2 id="goes-title">Where the data goes</H2>
            <Lead className="mt-5">
              Traffic data underpins almost every transportation decision. Our studies support signal timing and coordination, traffic impact assessments, road safety
              reviews, transport planning and model calibration, pavement design and maintenance planning, and programs for walking and cycling.
            </Lead>
          </div>
          <dl className="border-t border-rule lg:col-span-6">
            {deliverables.map((d) => (
              <div key={d.name} className="grid gap-x-6 gap-y-1.5 border-b border-rule py-5 sm:grid-cols-3">
                <dt className="font-semibold text-ink">{d.name}</dt>
                <dd className="text-[0.9375rem] text-ink-2 sm:col-span-2">{d.note}</dd>
              </div>
            ))}
          </dl>
        </div>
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

      <ClosingCta title="Plan your next traffic study" lead="Tell us about your sites, study periods and the questions you need answered." />
    </>
  );
}
