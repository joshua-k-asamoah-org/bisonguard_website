import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import { Accordion } from "@/components/site/motion-bits";
import { H2, Section, TextLink } from "@/components/site/ui";
import { office } from "@/content/company";
import { faqGroups } from "@/content/faqs";
import { site } from "@/content/site";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to InfiniCity Labs in Fargo, North Dakota about a survey, a traffic study, a platform or research.",
  alternates: { canonical: "/contact" },
};

const helps = [
  { k: "Where", v: "The network, corridor or intersections, and roughly how many miles or approaches." },
  { k: "What", v: "Pavement condition, an asset inventory, counts, a safety study or a platform." },
  { k: "When", v: "The date you need results by and the decision or report they feed." },
  { k: "What you have", v: "Existing cameras, imagery or past surveys we could start from." },
];

const next = [
  { title: "We read your message", text: "A person on the team reads it and replies by email." },
  { title: "We talk through your network", text: "A short call about your roads, cameras or study, and what you need to deliver." },
  { title: "We send a plan", text: "The collection method, the deliverables and a quote, or a pilot on your own footage." },
];

const pick = (qs: string[]) => faqGroups.flatMap((g) => g.items).filter((f) => qs.includes(f.q));

export default function ContactPage() {
  const faqs = pick(["Can we try it on our own roads before committing?", "How is pricing structured?", "How is our footage and data handled?", "Do you take on custom projects or research collaborations?"]);
  return (
    <>
      <PhotoHero
        short
        photo={{ src: "/media/site/roller.webp", alt: "A road roller working on a street behind traffic cones", position: "50% 55%" }}
        section="Contact"
        title="Talk to us"
        lead="A survey you are planning, a corridor you need counted, a platform you want to try or a research question."
        cta={{ label: "Write to us", href: "#message" }}
      />

      <section id="message" className="scroll-mt-16 bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2">Send us a message</h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">A person on the team reads every message and replies by email.</p>
            <div className="theme-light form-light mt-8 bg-white">
              <ContactForm />
            </div>
          </div>
          <aside aria-labelledby="reach-title" className="flex flex-col bg-navy p-8 text-white sm:p-10 lg:col-span-5">
            <h2 id="reach-title" className="font-serif text-[1.75rem] leading-tight font-bold">
              Other ways to reach us
            </h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-white/65">Email</dt>
                <dd className="mt-1 text-lg font-semibold">
                  <a href={`mailto:${site.email}`} className="underline decoration-orange decoration-2 underline-offset-4 hover:text-white/85">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/65">Office</dt>
                <dd className="mt-1 text-lg font-semibold">{office.city}</dd>
              </div>
              <div>
                <dt className="text-white/65">Hours</dt>
                <dd className="mt-1 text-lg font-semibold">{office.hours}</dd>
              </div>
            </dl>

            <h3 className="mt-10 border-t border-white/15 pt-8 font-serif text-xl font-bold">What happens next</h3>
            <ol className="mt-5 space-y-4">
              {next.map((n, i) => (
                <li key={n.title} className="flex gap-4">
                  <span className="font-serif text-xl font-bold text-orange">{i + 1}</span>
                  <span className="leading-relaxed text-white/80">
                    <span className="font-semibold text-white">{n.title}.</span> {n.text}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-auto space-y-3 border-t border-white/15 pt-8 max-lg:mt-10">
              <p className="text-white/80">
                Want to see a platform?{" "}
                <Link href="/request-a-demo" className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4">
                  Request a demo
                </Link>
              </p>
              <p className="text-white/80">
                Already a customer?{" "}
                <a href="https://app.infinicitylabs.org" className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4">
                  Sign in
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Section tone="mist" labelledBy="form-title">
        <H2 id="form-title" className="max-w-[24ch]">
          Four things that help us reply with something useful the first time
        </H2>
        <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {helps.map((h) => (
            <div key={h.k} className="border-t-2 border-orange pt-5">
              <dt className="font-serif text-2xl font-bold text-ink">{h.k}</dt>
              <dd className="mt-3 leading-relaxed text-ink-2">{h.v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="cfaq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="cfaq-title">Before you write</H2>
            <TextLink href="/faq" className="mt-6">
              All questions
            </TextLink>
          </div>
          <Accordion items={faqs} className="lg:col-span-8" />
        </div>
      </Section>
    </>
  );
}
