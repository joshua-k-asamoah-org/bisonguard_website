import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import { Button, ClosingCta, H2, Lead, Section } from "@/components/site/ui";
import { FaqJsonLd } from "@/components/faq";
import { ServiceJsonLd } from "@/components/json-ld";
import { getService } from "@/content/catalog";
import { LoopVideo } from "@/components/site/loop-video";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("traffic-management");

export const metadata: Metadata = {
  title: "Traffic management and camera monitoring",
  description:
    "Bring your traffic cameras into one view: a live camera wall, a camera map, automated counts and AI event detection for traffic management centers.",
  alternates: { canonical: s.href },
};

const levels = [
  {
    n: "01",
    title: "Control center oversight",
    text: "A centralized dashboard gives operators one view of the network, so they can monitor conditions, make informed decisions and step in when something needs attention.",
    tags: ["Centralized dashboard", "Real-time monitoring", "Decision support", "Operator intervention"],
  },
  {
    n: "02",
    title: "Real-time analysis",
    text: "AI processes every live feed to detect patterns, spot congestion as it builds and identify potential risks the moment they appear, so operators are not left scanning screens one at a time.",
    tags: ["AI algorithms", "Pattern detection", "Congestion prediction", "Risk assessment"],
  },
  {
    n: "03",
    title: "Reporting and optimization",
    text: "Reports and performance metrics turn what the cameras see into evidence for traffic planning, infrastructure investment and long-term transportation strategy.",
    tags: ["Performance metrics", "Traffic planning", "Infrastructure analysis", "Strategic insights"],
  },
];

const controlRoom = [
  { title: "Live camera wall", text: "Every feed on one screen, with a featured view for the camera that needs attention most." },
  { title: "Interactive camera map", text: "See where each camera sits on the network and open any feed straight from the map." },
  { title: "Status at a glance", text: "Each feed is labeled with its current state, such as free flow, congested, counting or monitoring." },
  { title: "AI tracking, day and night", text: "Vehicles are detected and tracked continuously, including on low-light night-time feeds." },
  { title: "Scheduled and incident recordings", text: "Record on a schedule for studies, or capture footage when an incident happens for later review." },
  { title: "Automated counts from live feeds", text: "Turn any camera into a counting station, with volumes and turning movements produced automatically." },
];

const events = [
  { title: "Congestion and queues", text: "Slowdowns and growing queues on corridors and approaches." },
  { title: "Stopped vehicles", text: "Vehicles stalled in a live lane or on the shoulder." },
  { title: "Wrong-way movements", text: "Vehicles traveling against the flow or making prohibited turns." },
  { title: "Crashes and near misses", text: "Collisions and close calls captured for review and safety analysis." },
  { title: "People on the roadway", text: "Pedestrians where they should not be, such as on a freeway." },
  { title: "Unusual patterns", text: "Traffic that departs from what is normal for that place and time." },
];

const steps = [
  { title: "Connect", text: "Bring existing cameras into the system, or add new ones where coverage is limited." },
  { title: "Monitor", text: "Watch every feed on the camera wall and map, with live status on each one." },
  { title: "Detect", text: "AI analyzes the video in real time and flags events as they happen." },
  { title: "Respond", text: "Operators verify each event, record the footage and decide how to act." },
  { title: "Improve", text: "Reports and trends feed planning, operations and investment decisions." },
];

const coverage = [
  {
    label: "Existing network",
    title: "Get more from cameras already in place",
    text: "Connect the traffic cameras your agency already operates and add AI monitoring, counting and event detection on top, without replacing field equipment.",
  },
  {
    label: "New deployment",
    title: "Fill the gaps in coverage",
    text: "Where coverage is limited or missing, we deploy new cameras and bring them into the same view as the rest of your network.",
  },
];

const faqs = [
  { q: "Do operators stay in control?", a: "Yes. The AI watches the feeds and flags events, and operators review each one and decide what to do." },
  { q: "Do we need to replace our cameras?", a: "No. The system connects to existing camera networks, and new cameras are only needed where coverage is limited or missing." },
  { q: "Does it work at night?", a: "Yes. AI tracking runs continuously on day and night-time feeds." },
  { q: "Can recordings be scheduled?", a: "Yes. Set recordings for planned studies, or capture footage when an incident happens." },
  { q: "How are reports delivered?", a: "Through the dashboard, with performance metrics, trends and summaries available to download and share." },
];

const eyebrow = "font-mono text-xs tracking-[0.22em] uppercase";

export default function TrafficManagementPage() {
  return (
    <>
      <ServiceJsonLd service={s} />
      <FaqJsonLd items={faqs} />
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/media/site/markings.webp", alt: "Fresh white lane markings on dark asphalt in daylight", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Traffic management"
        title="Traffic management solutions"
        lead="A live camera wall, an interactive camera map and AI that watches every feed around the clock, with your operators in control of every decision."
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      {/* What the system is, and the live camera wall video */}
      <Section labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className={`${eyebrow} text-orange-btn`}>Traffic management solutions</p>
            <H2 id="intro-title" className="mt-4">
              One view of every camera, intersection and incident
            </H2>
            <Lead className="mt-5">
              Our Traffic Management Control System brings an agency&apos;s traffic cameras into one view, with a live camera wall and an interactive camera map for
              monitoring network operations. AI watches every feed around the clock, turning live video into traffic counts, congestion status and safety alerts, while
              operators stay in control of every decision.
            </Lead>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/request-a-demo">Request a demo</Button>
              <Button href="#levels" kind="outline-dark">
                Explore the solution
              </Button>
            </div>
          </div>
          <figure data-reveal="up" suppressHydrationWarning className="lg:col-span-6">
            <LoopVideo
              src="/media/services/traffic-management/camera-wall.mp4"
              poster="/media/services/traffic-management/camera-wall-poster.jpg"
              width={1216}
              height={796}
              label="Live camera wall with six continuous traffic feeds, each labeled with its status such as flow, congested, count and AI live tracking"
              className="block h-auto w-full border border-rule bg-white"
            />
            <figcaption className="mt-2.5 text-sm text-ink-3">
              Live camera wall: continuous feeds, day and night, each showing its current status at a glance.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Three levels */}
      <Section tone="mist" id="levels" labelledBy="levels-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="levels-title" className="lg:col-span-6">
            From live video to better decisions
          </H2>
          <Lead className="lg:col-span-6">
            The system works on three levels: what operators see right now, what the AI finds in the video, and what the data says about the network over time.
          </Lead>
        </div>
        <div data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-5 lg:grid-cols-3">
          {levels.map((l, i) => (
            <article key={l.n} style={{ ["--i" as string]: i }} className="lift flex flex-col border border-t-[3px] border-rule border-t-orange bg-white p-8">
              <p className="font-mono text-[0.8125rem] text-orange-btn">{l.n}</p>
              <h3 className="mt-4 font-serif text-2xl leading-tight font-bold">{l.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{l.text}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {l.tags.map((t) => (
                  <li key={t} className="border border-rule px-3 py-1.5 text-[0.8125rem] font-medium text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* Control room */}
      <Section labelledBy="room-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="room-title" className="lg:col-span-6">
            Inside the control room
          </H2>
          <Lead className="lg:col-span-6">Everything an operator needs to watch the network and act on what they see, in one place.</Lead>
        </div>
        <div className="mt-10 grid border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-3">
          {controlRoom.map((c) => (
            <div key={c.title} className="border-r border-b border-rule p-8">
              <h3 className="font-serif text-xl leading-tight font-bold">{c.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Event detection */}
      <Section tone="navy" labelledBy="events-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className={`${eyebrow} text-orange`}>AI event detection</p>
            <H2 id="events-title" className="mt-4">
              Know the moment something changes
            </H2>
          </div>
          <Lead tone="navy" className="lg:col-span-6">
            No operator can watch every screen at once. The AI keeps watch on all of them and flags events for review, so attention goes where it is needed.
          </Lead>
        </div>
        <div data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <div key={e.title} style={{ ["--i" as string]: i }} className="border border-line bg-surface p-7">
              <h3 className="text-lg font-semibold text-white">{e.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-white/70">{e.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Five steps */}
      <Section labelledBy="steps-title">
        <H2 id="steps-title">From camera to decision</H2>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((st, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={st.title} style={{ ["--i" as string]: i }}>
                <div aria-hidden className="flex items-center gap-2.5">
                  <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-full font-mono text-[0.8125rem] text-white ${last ? "bg-orange-btn" : "bg-navy"}`}>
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

      {/* Existing cameras or new ones */}
      <Section tone="mist" labelledBy="coverage-title">
        <H2 id="coverage-title" className="max-w-[28ch]">
          Works with the cameras you have, or the ones you need
        </H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {coverage.map((c) => (
            <div key={c.label} className="border border-rule bg-white p-8 lg:p-9">
              <p className={`${eyebrow} text-orange-btn`}>{c.label}</p>
              <h3 className="mt-3 font-serif text-[1.375rem] leading-tight font-bold">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Questions */}
      <Section labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Common questions</H2>
            <p className="mt-4 leading-relaxed text-ink-2">
              Built for traffic management centers, city and county traffic operations, and state and regional road agencies.
            </p>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="See your network in one view" lead="Book a demo of the Traffic Management Control System with your own camera locations in mind." />
    </>
  );
}
