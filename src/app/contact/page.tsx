import type { Metadata } from "next";
import Image from "next/image";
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
  { title: "We read your message", text: "A person on the team reads it and replies." },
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

      <section id="message" className="grid scroll-mt-16 bg-white text-ink [color-scheme:light] lg:grid-cols-2">
        <div className="order-2 bg-mist p-5 sm:p-10 lg:order-1 lg:p-14">
          <Image
            src="/media/asset-map-fargo.webp"
            alt="A map of Fargo, where we are based, with the signs found on our survey routes"
            width={1140}
            height={818}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full border border-rule lg:sticky lg:top-24"
          />
        </div>
        <div className="order-1 px-5 pt-12 pb-16 sm:px-10 lg:order-2 lg:px-14 lg:pt-14 xl:px-20">
          <h2 className="t-h2">Send us a message</h2>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-2">
            A person on the team will reply.
          </p>
          <div className="theme-light form-light mt-8 bg-white">
            <ContactForm />
          </div>
          <dl className="mt-10 grid gap-6 border-t border-rule pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-ink-3">Email</dt>
              <dd className="mt-1 font-semibold">
                <a href={`mailto:${site.email}`} className="underline decoration-orange decoration-2 underline-offset-4">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-3">Office</dt>
              <dd className="mt-1 font-semibold">{office.city}</dd>
            </div>
            <div>
              <dt className="text-ink-3">Hours</dt>
              <dd className="mt-1 font-semibold">{office.hours}</dd>
            </div>
          </dl>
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

      <Section labelledBy="next-title">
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
