import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { PhotoHero } from "@/components/site/photo-hero";
import { corridorSurvey as study } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Corridor pavement survey case study",
  description: study.summary,
  alternates: { canonical: study.href },
  ...(study.draft ? { robots: { index: false, follow: false } } : {}),
};

const steps = [
  { title: "Record", text: "The corridor was driven once, in five survey segments, at an average of 32 km/h. Video and GPS were recorded together." },
  { title: "Detect", text: "AdAMS sampled the footage, found the pavement distress in it and tied each record to its place on the road." },
  { title: "Report", text: "The results were compiled into a report with the distress inventory, its severity and its map positions." },
];

const received = [
  { name: "Distress inventory", note: "Every record with its type, severity and position." },
  { name: "Severity bands", note: "The worst records separated out, for field verification and repair scoping." },
  { name: "Map layers", note: "Results placed on the map for GIS review." },
  { name: "Written report", note: "The findings and the basis of the survey, in one document." },
];

/** A gap only the client or the team can fill. Shown while the page is a draft. */
function ToConfirm({ children }: { children: React.ReactNode }) {
  if (!study.draft) return null;
  return (
    <p className="mt-6 border-2 border-dashed border-orange-btn bg-white p-5 text-[0.9375rem] leading-relaxed text-ink">
      <span className="font-semibold text-orange-btn">To confirm: </span>
      {children}
    </p>
  );
}

export default function CorridorSurveyPage() {
  if (study.draft && process.env.NODE_ENV === "production") notFound();
  const { total, types, leading, high } = study.distress;
  const bars = [
    { name: leading.name, count: leading.count },
    { name: `The other ${types - 1} distress types together`, count: total - leading.count },
  ];

  return (
    <>
      <PhotoHero
        photo={{ src: "/hero/road-3.webp", alt: "A road through a built-up area, seen from above", position: "50% 50%" }}
        section="Case study"
        title={study.title}
        lead={study.summary}
        cta={{ label: "Plan a survey", href: "/contact" }}
      />

      {/* Key figures */}
      <section aria-label="Key figures" className="bg-navy pb-16 text-white lg:pb-20">
        <dl className="wrap grid grid-cols-2 gap-px pt-16 lg:grid-cols-4 lg:pt-20">
          {study.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-l border-line py-2 pl-5">
              <dt className="mt-2 text-white/70">{f.label}</dt>
              <dd className="font-serif text-[2.5rem] leading-none sm:text-[3.25rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section labelledBy="need-title">
        <div className="grid gap-6 lg:grid-cols-12">
          <H2 id="need-title" className="lg:col-span-5">
            What was needed
          </H2>
          <div className="lg:col-span-7">
            <Lead>
              A current record of the pavement distress along one corridor: what kind it is, how severe it is and where it sits, so that field checks could start with the
              worst of it.
            </Lead>
            <ToConfirm>who the client was, whether we may name them and the road, when the survey ran, and why they needed it.</ToConfirm>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="how-title">
        <H2 id="how-title">How it was done</H2>
        <ol data-reveal="stagger" suppressHydrationWarning className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} style={{ ["--i" as string]: i }} className="border border-t-[3px] border-rule border-t-orange bg-white p-8">
              <p aria-hidden className="font-mono text-[0.8125rem] text-orange-btn">
                0{i + 1}
              </p>
              <h3 className="mt-4 font-serif text-2xl leading-tight font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="found-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <H2 id="found-title">What the survey found</H2>
            <Lead className="mt-5">
              {total} distress records across {types} types. Longitudinal cracking made up more than half of them, and {high} records were in the high-severity band.
            </Lead>
            <dl className="mt-8 space-y-6">
              {bars.map((b, i) => (
                <div key={b.name}>
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-ink">{b.name}</dt>
                    <dd className="font-serif text-xl font-bold">{b.count}</dd>
                  </div>
                  <div aria-hidden className="mt-2 h-3 bg-mist">
                    <div className={i === 0 ? "h-full bg-orange" : "h-full bg-navy"} style={{ width: `${(b.count / total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <figure className="lg:col-span-6">
            <Image
              src="/images/app/adams-03-crack-detection-frame.webp"
              alt="A survey frame from a vehicle-mounted camera with a crack in the asphalt boxed by the detection model"
              width={1920}
              height={1093}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="block h-auto w-full border border-rule"
            />
            <figcaption className="mt-2.5 text-sm text-ink-3">An example of a crack detected in an AdAMS survey frame.</figcaption>
            <ToConfirm>replace this with a road photo or a frame from this survey, with no app screens.</ToConfirm>
          </figure>
        </div>
      </Section>

      <Section tone="mist" labelledBy="received-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <H2 id="received-title">What was delivered</H2>
            <TextLink href="/services/roadway-data-collection" className="mt-6">
              About this service
            </TextLink>
          </div>
          <div className="lg:col-span-7">
            <dl className="border-t border-rule">
              {received.map((d) => (
                <div key={d.name} className="grid gap-x-6 gap-y-1.5 border-b border-rule py-5 sm:grid-cols-3">
                  <dt className="font-semibold text-ink">{d.name}</dt>
                  <dd className="text-[0.9375rem] text-ink-2 sm:col-span-2">{d.note}</dd>
                </div>
              ))}
            </dl>
            <ToConfirm>what the client did with the results, whether an engineer reviewed them before delivery, and a one-line quote we have permission to use.</ToConfirm>
          </div>
        </div>
      </Section>

      <ClosingCta title="Plan a survey of your own network" lead="Tell us which roads you look after and what you need to know about them." />
    </>
  );
}
