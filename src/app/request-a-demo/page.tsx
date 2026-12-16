import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { Accordion } from "@/components/site/motion-bits";
import { BrowserFrame, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { Desktop, real } from "@/components/site/devices";
import { faqGroups } from "@/content/faqs";
import { site } from "@/content/site";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Request a demo",
  description: "See AdAMS, TMC, RoadLogger or Turnflow in a live demo with our team, on data like yours.",
  alternates: { canonical: "/request-a-demo" },
};

const shows: Record<string, string[]> = {
  adams: ["The assets map, layer by layer", "A recording with its sign detections", "Pavement condition by segment", "Raising a work order from a defect"],
  tmc: ["The live wall and the camera map", "Scheduling a recording", "Running an analysis on a recording", "Volume, speed, occupancy and density results"],
  roadlogger: ["Recording a drive on a phone", "Reporting a defect from the field", "A case in the Road Operation Center", "Comparing visits to the same defect"],
  turnflow: ["Choosing footage or a public camera", "Drawing zones on the approaches", "Reviewing passages against the video", "Exporting the count report"],
};

const pick = (qs: string[]) => faqGroups.flatMap((g) => g.items).filter((f) => qs.includes(f.q));

export default function RequestDemoPage() {
  const faqs = [
    ...pick(["What equipment do we need?", "Can we try it on our own roads before committing?", "Which products should we start with?"]),
    {
      q: "Where do we sign in after the demo?",
      a: "AdAMS, TMC and RoadLogger open from app.infinicitylabs.org. Turnflow has its own sign-in at turnflow.infinicitylabs.org.",
    },
  ];
  return (
    <>
      <PhotoHero
        short
        photo={{ src: "/media/site/interchange.webp", alt: "A highway crossing over another on an interchange, seen from the air", position: "50% 50%" }}
        section="Request a demo"
        title="See the platforms on data like yours"
        lead="Tell us which platform and what you manage, and we will set up a live session around it."
        cta={{ label: "Book the session", href: "#book" }}
      />

      <section id="book" className="scroll-mt-16 overflow-clip bg-mist pt-14 pb-20 text-ink [color-scheme:light] lg:pt-16 lg:pb-24">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 className="t-h2">Book a session</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              A live session with our team, on the platform you pick.
            </p>
            <div className="theme-light form-light mt-8 bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
            <p className="mt-6 text-ink-2">
              Prefer email?{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-orange decoration-2 underline-offset-4">
                {site.email}
              </a>
            </p>
          </div>
          <aside aria-labelledby="covers-title" className="bg-navy p-8 text-white sm:p-10 lg:col-span-6 lg:col-start-7 lg:mt-[4.5rem]">
            <h2 id="covers-title" className="font-serif text-[1.75rem] leading-tight font-normal">
              What the demo covers
            </h2>
            <p className="mt-4 leading-relaxed text-white/80">We spend the session on the platform you pick, with the screens you would use every day.</p>
            <dl className="mt-8 space-y-6">
              {platforms.map((p) => (
                <div key={p.slug} className="border-t border-white/15 pt-5">
                  <dt className="text-lg font-medium">{p.name}</dt>
                  <dd className="mt-1 leading-relaxed text-white/75">{shows[p.slug].map((t, i) => (i ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join("; ")}.</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <Section labelledBy="shows-title">
        <H2 id="shows-title">What we show in each demo</H2>
        <Lead className="mt-5">We spend the session on the platform you pick, with the screens you would use every day.</Lead>
        <div className="mt-14 space-y-16">
          {platforms.map((p) => (
            <article key={p.slug} className="grid gap-8 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h3 className="font-serif text-[1.75rem] font-normal">{p.name}</h3>
                {p.fullName && <p className="mt-1 text-ink-2">{p.fullName}</p>}
                <ol className="mt-6 space-y-3">
                  {shows[p.slug].map((t, n) => (
                    <li key={t} className="flex gap-3 text-ink-2">
                      <span className="font-mono text-orange-btn">{n + 1}</span>
                      {t}
                    </li>
                  ))}
                </ol>
                <TextLink href={p.href} className="mt-6">
                  About {p.name}
                </TextLink>
              </div>
              <div className="lg:col-span-8">
                {p.slug === "adams" ? (
                  <Desktop shot={real.annotate} light sizes="(min-width: 1024px) 60vw, 100vw" />
                ) : p.slug === "roadlogger" ? (
                  <Desktop shot={real.roc} sizes="(min-width: 1024px) 60vw, 100vw" />
                ) : p.slug === "turnflow" ? (
                  <Desktop shot={real.turnflow} sizes="(min-width: 1024px) 60vw, 100vw" />
                ) : (
                  <BrowserFrame {...p.image} sizes="(min-width: 1024px) 60vw, 100vw" />
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="mist" labelledBy="dfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="dfaq-title">Before the demo</H2>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>
    </>
  );
}
