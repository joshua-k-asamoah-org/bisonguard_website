import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/contact-form";
import { Accordion } from "@/components/site/motion-bits";
import { H2, Lead, PageOpening, Section, TextLink } from "@/components/site/ui";
import { office } from "@/content/company";
import { faqGroups } from "@/content/faqs";
import { site } from "@/content/site";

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
  { title: "We read your message", text: "A person on the team reads it and replies." },
  { title: "We talk through your network", text: "A short call about your roads, cameras or study, and what you need to deliver." },
  { title: "We send a plan", text: "The collection method, the deliverables and a quote, or a pilot on your own footage." },
];

const pick = (qs: string[]) => faqGroups.flatMap((g) => g.items).filter((f) => qs.includes(f.q));

export default function ContactPage() {
  const faqs = pick(["Can we try it on our own roads before committing?", "How is pricing structured?", "How is our footage and data handled?", "Do you take on custom projects or research collaborations?"]);
  return (
    <>
      <PageOpening
        title="Talk to us"
        lead="A survey you are planning, a corridor you need counted, a platform you want to try or a research question. Write to us and a person on the team will reply."
        aside={
          <dl className="grid gap-x-10 gap-y-8 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-white/65">Email</dt>
              <dd className="mt-1 text-lg font-semibold">
                <a href={`mailto:${site.email}`} className="underline decoration-orange decoration-2 underline-offset-4">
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
            <div>
              <dt className="text-white/65">Platform users</dt>
              <dd className="mt-1 text-lg font-semibold">
                <a href="https://app.infinicitylabs.org" className="underline decoration-orange decoration-2 underline-offset-4">
                  Sign in
                </a>
              </dd>
            </div>
          </dl>
        }
      />

      <Section labelledBy="form-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="form-title">Send us a message</H2>
            <p className="mt-6 text-ink-2">These four things help us reply with something useful the first time:</p>
            <dl className="mt-6 border-t border-rule">
              {helps.map((h) => (
                <div key={h.k} className="border-b border-rule py-4">
                  <dt className="font-semibold text-ink">{h.k}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{h.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="theme-light form-light bg-white lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="next-title">
        <H2 id="next-title">What happens after you write</H2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {next.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-6">
              <span className="font-serif text-4xl font-bold text-orange">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="where-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <H2 id="where-title">Based in Fargo, North Dakota</H2>
            <Lead className="mt-5">
              We grew out of the SMART Lab at North Dakota State University. Many of the maps on this site show survey routes around Fargo.
            </Lead>
            <TextLink href="/about" className="mt-6">
              About us
            </TextLink>
          </div>
          <div className="lg:col-span-7">
            <Image
              src="/media/asset-map-fargo.webp"
              alt="A map of Fargo with signs found on our survey routes"
              width={1140}
              height={818}
              className="h-auto w-full border border-rule"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="cfaq-title">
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
