import type { Metadata } from "next";
import { Accordion } from "@/components/site/motion-bits";
import Image from "next/image";
import { Desktop, real } from "@/components/site/devices";
import { TurningMovements, fhwaClasses } from "@/components/site/figures";
import { ClosingCta, Deliverables, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { ScrollZoom, StatBand } from "@/components/site/patterns";
import { getService } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

const s = getService("traffic-data-collection");

export const metadata: Metadata = {
  title: "Traffic data collection",
  description:
    "Video-based turning movement counts in 15-minute intervals, FHWA vehicle classification, pedestrian and bicycle counts, speed, delay and queue studies.",
  alternates: { canonical: s.href },
};


const studies = [
  {
    img: { src: "/media/products/turnflow/camera9-annotated.webp", w: 1920, h: 1080, alt: "Road users tracked and labelled across an intersection in annotated video" },
    title: "Pedestrian and bicycle volumes",
    text: "People walking and cycling counted at each crosswalk and approach, in the same intervals as the vehicle counts, so you can see them side by side.",
    use: "Crossing improvements, school routes, active transportation plans",
  },
  {
    img: { src: "/media/products/tmc/results.webp", w: 1719, h: 865, alt: "A highway camera analysis with vehicles detected and speed and volume beside the frame" },
    title: "Speed, travel time and delay",
    text: "Speeds measured from the video along a corridor or through an intersection, with travel time and delay for the study periods you choose.",
    use: "Speed management, corridor studies, before-and-after evaluations",
  },
  {
    img: { src: "/media/products/turnflow/zones.webp", w: 1686, h: 948, alt: "Zones drawn on each approach of an intersection camera frame" },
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
      <PhotoHero
        photo={{ src: "/hero/road-1.webp", alt: "A signalised intersection with crosswalks and turning lanes, seen from above", position: "50% 50%" }}
        section="Services"
        sectionHref="/services"
        crumb="Traffic data"
        title="Traffic data collection"
        lead="Turning movements in 15-minute intervals, FHWA vehicle classes, pedestrians, bicycles, speed and queues. Counted from video and checked by an engineer."
        cta={{ label: "Request a count", href: "/contact" }}
      />

      <section className="bg-mist py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="t-h2 lg:col-span-6">Every count runs in Turnflow</h2>
            <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
              One dashboard per project: vehicles counted, movement passages, saved runs and the annotated video each number came from.
            </p>
          </div>
          <Desktop shot={real.turnflow} sizes="(min-width: 1280px) 1000px, 100vw" className="mx-auto mt-12 max-w-[62rem]" />
        </div>
      </section>
      {/* /HERO */}

      {/* Turning movements: the arrows draw themselves, the numbers count up */}
      <Section labelledBy="tmc-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <H2 id="tmc-title">Turning movement counts</H2>
            <Lead className="mt-5">
              A four-leg intersection has twelve movements: left, through and right from each of the four approaches. We count every one, by approach and movement, in
              15-minute intervals, for the periods your study needs.
            </Lead>
            <StatBand
              tone="white"
              className="mt-10 !grid-cols-3 md:!grid-cols-3"
              stats={[
                { value: "4", label: "Approaches" },
                { value: "12", label: "Movements" },
                { value: "15", label: "Minutes per interval" },
              ]}
            />
          </div>
          <div className="lg:col-span-6">
            <TurningMovements className="mx-auto max-w-md" />
          </div>
        </div>
      </Section>

      <section aria-label="An intersection count in Turnflow" className="bg-white pb-20 lg:pb-28">
        <ScrollZoom className="mx-auto max-w-[84rem]">
          <Image
            src="/media/products/turnflow/camera9-annotated.webp"
            alt="Annotated intersection video from Camera 9: each tracked vehicle boxed and labelled, with the running movement counts beside the frame"
            width={1920}
            height={1080}
            sizes="(min-width: 1344px) 1344px, 100vw"
            className="block h-auto w-full"
          />
        </ScrollZoom>
      </section>

      {/* FHWA: thirteen numbered tiles */}
      <section aria-labelledby="fhwa-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <H2 id="fhwa-title" className="lg:col-span-6">
              Vehicle classification by FHWA class
            </H2>
            <Lead tone="navy" className="lg:col-span-6">
              For corridor and pavement design work we classify each vehicle into the FHWA 13-category scheme, so trucks are reported by type rather than as one total.
            </Lead>
          </div>
          <ol data-reveal="stagger" suppressHydrationWarning className="mt-12 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {fhwaClasses.map((c, i) => (
              <li key={c} style={{ ["--i" as string]: i }} className={`group flex min-h-[9.5rem] ${i === fhwaClasses.length - 1 ? "col-span-2 sm:col-span-3" : ""} flex-col justify-between bg-navy p-5 transition-colors duration-300 hover:bg-navy-3`}>
                <span className="font-serif text-[2.25rem] leading-none font-bold text-orange transition-transform duration-500 group-hover:-translate-y-1">{i + 1}</span>
                <span className="mt-4 text-[0.9375rem] leading-snug text-white/85">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Other studies: three cards that lift */}
      <Section labelledBy="studies-title">
        <H2 id="studies-title">Other studies from the same video</H2>
        <div data-reveal="stagger" suppressHydrationWarning className="mt-12 grid gap-6 md:grid-cols-3">
          {studies.map((st, i) => (
            <article key={st.title} style={{ ["--i" as string]: i }} className="lift flex flex-col border border-rule bg-white">
              <div className="zoom aspect-[16/10] bg-mist">
                <Image src={st.img.src} alt={st.img.alt} width={st.img.w} height={st.img.h} sizes="(min-width: 768px) 30vw, 100vw" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-[1.375rem] leading-tight font-bold">{st.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{st.text}</p>
                <p className="mt-auto pt-5 text-[0.9375rem] leading-relaxed text-ink-2">
                  <span className="font-semibold text-ink">Used for: </span>
                  {st.use}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Cameras: theirs or ours */}
      <section aria-labelledby="cams-title" className="bg-mist py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <H2 id="cams-title">Your cameras or ours</H2>
          <Lead className="mt-5">
            Many agencies already run cameras at the intersections they want studied. We can count from those feeds directly. Where there is no camera, or the view does
            not cover every approach, we put up temporary cameras for the study period.
          </Lead>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div data-reveal="left" suppressHydrationWarning className="bg-navy p-6 text-white sm:p-8">
              <h3 className="font-serif text-2xl font-bold">Existing agency cameras</h3>
              <p className="mt-2 text-white/70">Highway and intersection cameras already streaming to your operations center.</p>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <div className="zoom">
                  <Image src="/media/products/tmc/cam-shrewsbury.webp" alt="A highway camera view with a truck boxed by the detection model" width={661} height={326} className="block h-auto w-full" sizes="(min-width: 1024px) 300px, 50vw" />
                </div>
                <div className="zoom">
                  <Image src="/media/products/tmc/cam-141.webp" alt="A highway camera at night with headlights streaming toward the camera" width={434} height={229} className="block h-auto w-full" sizes="(min-width: 1024px) 300px, 50vw" />
                </div>
              </div>
            </div>
            <div data-reveal="right" suppressHydrationWarning style={{ ["--d" as string]: "120ms" }} className="border border-rule bg-white p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-bold">Temporary study cameras</h3>
              <p className="mt-2 text-ink-2">Mounted for the study window where no camera covers the intersection.</p>
              <div className="zoom mt-6">
                <Image
                  src="/media/products/turnflow/camera9-source.webp"
                  alt="An intersection seen from a high camera, with the street sign and all four approaches in view"
                  width={1920}
                  height={1080}
                  className="block h-auto w-full"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What you receive: the report rises over the text */}
      <Section labelledBy="deliver-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <H2 id="deliver-title">What you receive</H2>
            <Lead className="mt-5">
              Count summaries you can drop into a traffic study, the annotated video behind every number, and a technical memorandum explaining the method and the periods
              covered.
            </Lead>
            <Deliverables className="mt-8">Count summaries, annotated video and technical memoranda.</Deliverables>
            <TextLink href="/services/traffic-intelligence" className="mt-5">
              Turn the counts into a safety or timing study
            </TextLink>
          </div>
          <div data-reveal="clip-x" suppressHydrationWarning className="lg:col-span-8">
            <Image
              src="/media/evidence/turnflow-cam9-report.webp"
              alt="A Turnflow traffic movement report for Camera 9: the recorded video with tracked vehicles and the confirmed passages by movement"
              width={1919}
              height={1005}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="block h-auto w-full shadow-frame"
            />
          </div>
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
