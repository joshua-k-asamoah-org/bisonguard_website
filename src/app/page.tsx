import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/home/hero";
import { PlatformTabs } from "@/components/site/platform-tabs";
import { DeskAndPhone, real } from "@/components/site/devices";
import { Accordion } from "@/components/site/motion-bits";
import { Testimonials } from "@/components/site/proof";
import { Reveal } from "@/components/motion";
import Link from "next/link";
import { ClosingCta, H2, Lead, Section, TextLink } from "@/components/site/ui";
import { services } from "@/content/catalog";
import { ReasonIcon, ServiceIcon, type ReasonIconName } from "@/components/site/service-icons";
import { approach, clients } from "@/content/company";



const faqs = [
  {
    q: "What data do you collect?",
    a: "Pavement condition and surface distress, roadway assets such as signs, markings, signals, guardrails, curb ramps, sidewalks, streetlights and storm drains, and traffic data: turning movement counts, vehicle classes, pedestrian and bicycle volumes, speed, travel time, delay and queues.",
  },
  {
    q: "Do we need a special survey vehicle?",
    a: "No. We can drive the network with a mounted camera, or your crews can collect with RoadLogger on an ordinary smartphone during the drives they already make.",
  },
  {
    q: "Can you use the traffic cameras we already have?",
    a: "Yes. We count from existing agency cameras where the view covers the approaches you need. Where it does not, we put up temporary cameras for the study period.",
  },
  {
    q: "How do you check what the AI produces?",
    a: "Every result is reviewed before delivery. Trained reviewers check each detection and engineers review ratings and counts. Anything that cannot be confirmed is corrected or left out.",
  },
  {
    q: "Which standards do you follow?",
    a: "Pavement scores follow the rating index your agency already uses, such as the Pavement Condition Index. Signs are coded to the MUTCD. Vehicles are classified with the FHWA 13-category scheme.",
  },
  {
    q: "What do we receive at the end?",
    a: "Depending on the service: PCI by segment, condition maps, asset inventories with reference imagery, count summaries, annotated video, technical memoranda and reports. Spatial data comes as GIS-ready layers for the systems you already use.",
  },
  {
    q: "Can our staff use the products themselves?",
    a: "Yes. AdAMS, TMC, RoadLogger and Turnflow are available to agencies that want to run studies and manage their network in-house. We can also run them for you.",
  },
  {
    q: "What are your office hours?",
    a: "Monday to Friday, 8:00 AM to 5:00 PM Central.",
  },
];

/** The questions section is hidden on the home page for now. Set to true to show it again. */
const SHOW_FAQ = false;

/** One photo per client type, keyed by the slug in company.ts. */
const clientPhotos: Record<string, { src: string; alt: string; position: string }> = {
  "state-dots": { src: "/hero/road-5.webp", alt: "A highway interchange with several levels of ramps, seen from the air", position: "50% 50%" },
  "local-agencies": { src: "/hero/road-3.webp", alt: "A downtown intersection with crosswalks, seen from directly above", position: "55% 50%" },
  mpos: { src: "/hero/road-2.webp", alt: "A large signalized intersection with queues on every approach, seen from above", position: "50% 50%" },
  "engineering-firms": { src: "/media/hero/roadway-survey.webp", alt: "A surveyor in a high-visibility vest setting up an instrument behind a survey vehicle", position: "78% 50%" },
};

const reasons: { icon: ReasonIconName; title: string; text: string }[] = [
  { icon: "evidence", title: "Real-time analytics", text: "Get instant insights into your asset performance with our powerful analytics dashboard." },
  { icon: "reviewed", title: "Enhanced security", text: "Keep your asset data secure with our enterprise-grade security protocols." },
  { icon: "phone", title: "Rapid deployment", text: "Get up and running quickly with our streamlined implementation process." },
  { icon: "layers", title: "Global accessibility", text: "Access your asset data from anywhere in the world, on any device." },
  { icon: "service", title: "Team collaboration", text: "Collaborate seamlessly with your team members on asset management tasks." },
  { icon: "standards", title: "Customizable workflows", text: "Tailor the platform to match your specific asset management processes." },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* About us */}
      <Section tone="white" labelledBy="about-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">About us</p>
            <H2 id="about-title" className="mt-4">
              A smart infrastructure company
            </H2>
            <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-ink-2">
              <p>
                InfiniCity Labs provides automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities. We
                bring engineering expertise and artificial intelligence together to solve complex challenges across transportation infrastructure and mobility.
              </p>
              <p>
                Our work turns everyday field data into reliable insight. That includes infrastructure condition assessments, asset inventories, traffic and mobility
                data, and safety analysis, delivered through platforms built for the people who manage transportation networks. With current, objective information in
                hand, agencies can plan maintenance with confidence, direct limited budgets where they matter most, and build transportation systems that are safer and
                more efficient for everyone who depends on them.
              </p>
            </div>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div className="bg-navy p-7 text-white sm:p-9">
              <p className="font-mono text-xs tracking-[0.22em] text-orange uppercase">Our mission</p>
              <p className="mt-5 text-[1.1875rem] leading-relaxed font-medium text-white">
                To advance how transportation infrastructure is measured, managed and improved, using data analytics, digital twins and intelligent systems that help
                communities build networks that are safer, more efficient and more sustainable.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Services */}
      <Section tone="mist" labelledBy="services-title">
        <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">Our services</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <H2 id="services-title" className="max-w-[20ch]">
            Delivering smart solutions and services
          </H2>
          <TextLink href="/services">All services</TextLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08} className="h-full">
              <article className="group lift relative flex h-full flex-col border border-rule bg-white p-7 sm:p-9">
                <ServiceIcon slug={s.slug} className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
                <h3 className="mt-7 text-[1.375rem] leading-snug font-medium tracking-[-0.01em] text-ink">
                  <Link href={s.href} className="outline-none after:absolute after:inset-0 group-hover:underline focus-visible:underline underline-offset-4">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-ink-2 sm:text-base">{s.overview}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How a project runs */}
      <Section tone="white" labelledBy="steps-title">
        <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">Our approach</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <H2 id="steps-title" className="max-w-[18ch]">
            A structured, four-step engagement.
          </H2>
          <TextLink href="/approach">Our approach</TextLink>
        </div>
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((s, i) => {
            const last = i === approach.length - 1;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-sm text-white bg-navy`}
                  >
                    0{i + 1}
                  </span>
                  {!last && <span aria-hidden className="hidden flex-1 border-t border-dashed border-ink/30 lg:block" />}
                </div>
                <h3 className="mt-7 text-[1.25rem] leading-snug font-medium text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </Section>

      {/* Products */}
      <Section tone="mist" labelledBy="products-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="products-title" className="lg:col-span-7">
            The products behind the work, available to your agency
          </H2>
          <Lead className="lg:col-span-5">
            The same software that powers our services is available to agencies that want to run studies and manage their network in-house.
          </Lead>
        </div>
        <div className="mt-12">
          <PlatformTabs />
        </div>
      </Section>

      {/* Who we are, with a real screen of the work */}
      <Section tone="navy" labelledBy="intro-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <H2 id="intro-title" className="lg:col-span-7">
            We turn field data into maintenance and operations decisions you can defend
          </H2>
          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] leading-relaxed text-white/80">
              Pavement surveys, asset inventories, traffic studies and safety assessments arrive with the imagery and the method behind every number. A crew&apos;s phone
              reports a defect, and it lands on the Road Operation Center map as a case.
            </p>
            <TextLink href="/about" tone="navy" className="mt-6">
              About InfiniCity Labs
            </TextLink>
          </div>
        </div>
        <DeskAndPhone shot={real.roc} phoneAt="right" className="mt-14 lg:mt-16" />
      </Section>

      {/* Who we serve */}
      <Section tone="white" labelledBy="clients-title">
        <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">Our clients</p>
        <H2 id="clients-title" className="mt-4">
          Who we serve
        </H2>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {clients.map((c, i) => {
            const photo = clientPhotos[c.slug];
            return (
              <Reveal as="li" key={c.slug} delay={i * 0.06} className="group">
                <div className="zoom relative aspect-[3/2] bg-navy lg:aspect-[4/5]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
                </div>
                <h3 className="mt-6 text-[1.25rem] leading-snug font-semibold text-ink">{c.name}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-ink-2">{c.line}</p>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* Why choose us */}
      <Section tone="navy" labelledBy="why-title">
        <p className="font-mono text-xs tracking-[0.22em] text-white/60 uppercase">Why choose us</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
          <H2 id="why-title" className="lg:col-span-6">
            Why InfiniCity Labs delivers excellence
          </H2>
          <Lead tone="navy" className="lg:col-span-5 lg:col-start-8">
            Our unique combination of research-driven expertise, proven technology solutions, and deep understanding of infrastructure, mobility, and smart systems
            enables us to deliver practical services that transform how cities manage their infrastructure, mobility, and smart systems.
          </Lead>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={(i % 3) * 0.06}
              className="group border border-white/20 bg-white/5 p-8 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-orange/60 hover:bg-white/10 motion-reduce:transform-none"
            >
              <ReasonIcon name={r.icon} className="h-16 w-16 text-white" />
              <h3 className="mt-7 text-[1.375rem] font-semibold transition-colors duration-300 group-hover:text-orange">{r.title}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Testimonials />

      {/* Questions: hidden for now, see SHOW_FAQ above */}
      {SHOW_FAQ && (
        <Section tone="mist" labelledBy="faq-title">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <H2 id="faq-title">Questions agencies ask us</H2>
              <TextLink href="/faq" className="mt-8">
                More questions
              </TextLink>
            </div>
            <Accordion items={faqs} className="lg:col-span-8" />
          </div>
        </Section>
      )}

      <ClosingCta />
    </>
  );
}
