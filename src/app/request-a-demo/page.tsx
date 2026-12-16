import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/contact-form";
import { Accordion } from "@/components/site/motion-bits";
import { BrowserFrame, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { faqGroups } from "@/content/faqs";
import { site } from "@/content/site";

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
      {/* Opening with the form beside the title */}
      <section className="-mt-[4.5rem] bg-navy pt-[4.5rem] text-white">
        <div className="wrap grid gap-12 pt-14 pb-20 lg:grid-cols-12 lg:pt-20 lg:pb-28">
          <div className="lg:col-span-5">
            <h1 className="t-h1 max-w-[14ch]">See the platforms on data like yours</h1>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/80 sm:text-lg">
              A live session with our team. Tell us which platform you are interested in and what you manage, and we will set up the demo around it.
            </p>
            <ul className="mt-10 space-y-4 border-t border-white/15 pt-8">
              {platforms.map((p) => (
                <li key={p.slug} className="flex gap-4">
                  <span className="w-28 shrink-0 font-semibold">{p.name}</span>
                  <span className="text-white/70">{p.line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-white/70">
              Prefer email?{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4">
                {site.email}
              </a>
            </p>
          </div>
          <div className="theme-light form-light bg-white p-6 text-ink sm:p-10 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <Section labelledBy="shows-title">
        <H2 id="shows-title">What we show in each demo</H2>
        <Lead className="mt-5">We spend the session on the platform you pick, with the screens you would use every day.</Lead>
        <div className="mt-14 space-y-16">
          {platforms.map((p) => (
            <article key={p.slug} className="grid gap-8 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h3 className="font-serif text-[1.75rem] font-bold">{p.name}</h3>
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
                {p.image.frame === "phone" ? (
                  <div className="flex justify-center gap-6 bg-mist py-10">
                    <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} className="h-auto w-[40%] max-w-[15rem]" sizes="15rem" />
                    <Image
                      src="/media/products/roadlogger/visit-1.webp"
                      alt="A RoadLogger inspection photo of cracked concrete beside a painted curb"
                      width={720}
                      height={1280}
                      className="h-auto w-[34%] max-w-[12rem] self-end"
                      sizes="12rem"
                    />
                  </div>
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
