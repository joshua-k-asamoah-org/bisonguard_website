import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { TurningMovements, fhwaClasses } from "@/components/site/figures";
import { BrowserFrame, Button, ClosingCta, Deliverables, H2, Lead, Section, Shot, TextLink } from "@/components/site/ui";
import { getService } from "@/content/catalog";

const s = getService("traffic-data-collection");

export const metadata: Metadata = {
  title: "Traffic data collection",
  description:
    "Video-based turning movement counts in 15-minute intervals, FHWA vehicle classification, pedestrian and bicycle counts, speed, delay and queue studies.",
  alternates: { canonical: s.href },
};

const movements = [
  { code: "NB", name: "Northbound", moves: "Left, through, right" },
  { code: "SB", name: "Southbound", moves: "Left, through, right" },
  { code: "EB", name: "Eastbound", moves: "Left, through, right" },
  { code: "WB", name: "Westbound", moves: "Left, through, right" },
];

const studies = [
  {
    title: "Pedestrian and bicycle volumes",
    text: "People walking and cycling counted at each crosswalk and approach, in the same intervals as the vehicle counts, so you can see them side by side.",
    use: "Crossing improvements, school routes, active transportation plans",
  },
  {
    title: "Speed, travel time and delay",
    text: "Speeds measured from the video along a corridor or through an intersection, with travel time and delay for the study periods you choose.",
    use: "Speed management, corridor studies, before-and-after evaluations",
  },
  {
    title: "Queue length",
    text: "How far queues back up on each approach, at signalized and unsignalized intersections, through the peak periods.",
    use: "Turn lane design, signal timing, access management",
  },
];

const faqs = [
  { q: "Can you count from our existing cameras?", a: "Yes, where the view covers the approaches you need. Otherwise we put up temporary cameras for the study period." },
  { q: "In what intervals are counts reported?", a: "Turning movement counts are reported by approach and movement in 15-minute intervals." },
  { q: "Which vehicle classes do you use?", a: "The FHWA 13-category classification scheme." },
  { q: "How do we know the counts are right?", a: "Every count is tied to the video passage that produced it, and an engineer reviews each dataset before delivery. You receive the annotated video with the summaries." },
];

export default function TrafficDataPage() {
  return (
    <>
      {/* HERO */}
      <section className="overflow-clip bg-mist pt-14 pb-20 text-ink [color-scheme:light] lg:pt-20 lg:pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:pt-6">
            <p className="text-ink-2">
              <Link href="/services" className="underline decoration-orange decoration-2 underline-offset-4">
                Services
              </Link>
            </p>
            <h1 className="t-h1 mt-5 max-w-[12ch]">Traffic data collection</h1>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-2 sm:text-lg">
              Turning movements in 15-minute intervals, FHWA vehicle classes, pedestrians, bicycles, speed and queues. Counted from video and checked by an engineer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Request a count</Button>
              <Button href="/platforms/turnflow" kind="outline-dark">
                See Turnflow
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="border border-rule bg-white shadow-frame lg:w-[64vw] lg:max-w-none">
              <Image
                src="/images/real/turnflow-vehicle-counting.webp"
                alt="The Turnflow dashboard for a vehicle counting project: vehicles counted, movement passages, saved runs and the annotated output from an overhead intersection camera"
                width={1293}
                height={738}
                priority
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>
      {/* /HERO */}

      <Section labelledBy="tmc-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <H2 id="tmc-title">Turning movement counts</H2>
            <Lead className="mt-5">
              A four-leg intersection has twelve movements: left, through and right from each of the four approaches. We count every one, by approach and movement, in
              15-minute intervals, for the periods your study needs.
            </Lead>
            <table className="mt-8 w-full border-collapse text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-ink/30 text-sm text-ink-3">
                  <th scope="col" className="py-2 pr-4 font-semibold">
                    Approach
                  </th>
                  <th scope="col" className="py-2 font-semibold">
                    Movements counted
                  </th>
                </tr>
              </thead>
              <tbody>
                {movements.map((m) => (
                  <tr key={m.code} className="border-b border-rule">
                    <td className="py-3 pr-4 text-ink">
                      <span className="mr-3 font-mono font-semibold">{m.code}</span>
                      {m.name}
                    </td>
                    <td className="py-3 text-ink-2">{m.moves}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="lg:col-span-6">
            <TurningMovements className="mx-auto max-w-md" />
          </div>
        </div>
        <BrowserFrame
          className="mt-20"
          src="/media/products/turnflow/camera9-annotated.webp"
          alt="Annotated intersection video from Camera 9: each tracked vehicle boxed and labelled, with the running movement counts beside the frame"
          width={1920}
          height={1080}
          title="Turnflow · Dashboard"
          sizes="(min-width: 1024px) 80vw, 100vw"
        />
      </Section>

      <Section tone="mist" labelledBy="fhwa-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="fhwa-title">Vehicle classification by FHWA class</H2>
            <Lead className="mt-5">
              For corridor and pavement design work we classify each vehicle into the FHWA 13-category scheme, so trucks are reported by type rather than as one
              total.
            </Lead>
          </div>
          <ol className="grid border-t border-ink/20 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {fhwaClasses.map((c, i) => (
              <li key={c} className="flex items-baseline gap-4 border-b border-rule py-3.5">
                <span className="w-8 shrink-0 font-mono text-sm font-semibold text-orange-btn">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.9375rem] text-ink">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="studies-title">
        <H2 id="studies-title">Other studies from the same video</H2>
        <div className="mt-12 divide-y divide-rule border-y border-rule">
          {studies.map((st) => (
            <Reveal key={st.title}>
              <article className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-10">
                <h3 className="font-serif text-[1.5rem] leading-tight font-bold lg:col-span-4">{st.title}</h3>
                <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5">{st.text}</p>
                <p className="text-sm leading-relaxed text-ink-3 lg:col-span-3">
                  <span className="block font-semibold text-ink">Used for</span>
                  {st.use}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="cams-title">
        <H2 id="cams-title">Your cameras or ours</H2>
        <Lead tone="navy" className="mt-5">
          Many agencies already run cameras at the intersections they want studied. We can count from those feeds directly. Where there is no camera, or the view
          does not cover every approach, we put up temporary cameras for the study period.
        </Lead>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">Existing agency cameras</h3>
            <p className="mt-2 text-white/70">Highway and intersection cameras already streaming to your operations center.</p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <Image src="/media/products/tmc/cam-shrewsbury.webp" alt="A highway camera view with a truck boxed by the detection model" width={661} height={326} className="h-full w-full object-cover" sizes="25vw" />
              <Image src="/media/products/tmc/cam-141.webp" alt="A highway camera at night with headlights streaming toward the camera" width={434} height={229} className="h-full w-full object-cover" sizes="25vw" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Temporary study cameras</h3>
            <p className="mt-2 text-white/70">Mounted for the study window where no camera covers the intersection.</p>
            <Image
              src="/media/products/turnflow/camera9-source.webp"
              alt="An intersection seen from a high camera, with the street sign and all four approaches in view"
              width={1920}
              height={1080}
              className="mt-6 h-auto w-full"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="deliver-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="deliver-title">What you receive</H2>
            <Lead className="mt-5">
              Count summaries you can drop into a traffic study, the annotated video behind every number, and a technical memorandum explaining the method and the
              periods covered.
            </Lead>
            <Deliverables className="mt-8">Count summaries, annotated video and technical memoranda.</Deliverables>
            <TextLink href="/services/traffic-intelligence" className="mt-5">
              Turn the counts into a safety or timing study
            </TextLink>
          </div>
          <Shot
            className="lg:col-span-7"
            src="/media/evidence/turnflow-cam9-report.webp"
            alt="A Turnflow traffic movement report for Camera 9: the recorded video with tracked vehicles and the confirmed passages by movement"
            width={1919}
            height={1005}
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>
      </Section>

      <Section tone="mist" labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="sfaq-title">Questions about traffic counts</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>

      <ClosingCta title="Planning a count?" lead="Tell us the intersections, the days and the periods. We will confirm the camera setup and send a quote." />
    </>
  );
}
