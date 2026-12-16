import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { BrowserFrame, ClosingCta, H2, Lead, Section, TextLink, Ticks } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Platforms",
  description: "AdAMS, TMC, RoadLogger and Turnflow: the software behind our services, available to agencies that want to run studies and manage their network in-house.",
  alternates: { canonical: "/platforms" },
};

const compare = [
  { slug: "adams", input: "Drive video from survey vehicles and RoadLogger", output: "Asset inventory, pavement condition, work orders, reports", who: "Asset and pavement managers" },
  { slug: "tmc", input: "Live and recorded feeds from your traffic cameras", output: "Live wall, recordings, volume, speed, occupancy, density, safety events", who: "Traffic operations centers" },
  { slug: "roadlogger", input: "A phone on the dashboard during routine drives", output: "Geotagged recordings, defect reports, cases tracked to repair", who: "Inspectors and maintenance crews" },
  { slug: "turnflow", input: "Recorded or public intersection camera video", output: "Turning movement counts by interval, evidence video, engineering report", who: "Traffic engineers and consultants" },
];

export default function PlatformsPage() {
  return (
    <>
      {/* HERO */}
      <PhotoHero
        photo={{ src: "/hero/road-6.webp", alt: "Two highways crossing on an interchange, seen from the air", position: "50% 50%" }}
        section="Platforms"
        title="The software behind our services"
        lead="Four platforms we built for our own work: AdAMS, TMC, RoadLogger and Turnflow."
        cta={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      {/* /HERO */}

      <section className="overflow-clip bg-white py-16 text-ink [color-scheme:light] lg:py-24">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-6">Four platforms, built for our own work first</h2>
          <p className="text-[1.0625rem] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8">
            Agencies use the same ones to run studies and manage their network themselves. Sign in at app.infinicitylabs.org.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-[88rem] px-4 sm:px-8 lg:mt-14">
          <div className="relative aspect-[16/9] sm:aspect-[16/8]">
            <Image
              src="/media/products/tmc/card-analysis.webp"
              alt="TMC analysis summary for a highway camera"
              width={1456}
              height={908}
              sizes="45vw"
              className="absolute top-[14%] left-0 z-10 h-auto w-[44%] border border-rule shadow-frame"
            />
            <Image
              src="/media/products/turnflow/camera9-annotated.webp"
              alt="Turnflow annotated output for an intersection count"
              width={1920}
              height={1080}
              sizes="45vw"
              className="absolute top-[18%] right-0 z-10 h-auto w-[44%] border border-rule shadow-frame"
            />
            <Image
              src="/images/real/adams-assets-map-fargo.webp"
              alt="The AdAMS assets map of Fargo with a sign record open"
              width={1293}
              height={714}
             
              sizes="60vw"
              className="absolute top-0 left-[19%] z-20 h-auto w-[56%] border border-rule shadow-frame"
            />
            <Image
              src="/images/real/roadlogger-phone-giffard.webp"
              alt="RoadLogger on a phone during a recorded drive"
              width={322}
              height={700}
              sizes="15vw"
              className="absolute top-[28%] right-[13%] z-30 h-auto w-[15%] drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      <Section labelledBy="compare-title">
        <H2 id="compare-title">Four platforms at a glance</H2>
        <dl className="mt-10 border-t border-rule lg:hidden">
          {compare.map((c) => {
            const p = platforms.find((x) => x.slug === c.slug)!;
            return (
              <div key={c.slug} className="border-b border-rule py-6">
                <dt>
                  <Link href={p.href} className="font-serif text-xl font-bold underline decoration-orange decoration-2 underline-offset-4">
                    {p.name}
                  </Link>
                </dt>
                <dd className="mt-3 space-y-2 text-ink-2">
                  <p>
                    <span className="font-semibold text-ink">Works from: </span>
                    {c.input}
                  </p>
                  <p>
                    <span className="font-semibold text-ink">Gives you: </span>
                    {c.output}
                  </p>
                  <p>
                    <span className="font-semibold text-ink">Used by: </span>
                    {c.who}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
        <div className="mt-12 hidden lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/30 text-sm text-ink-3">
                <th scope="col" className="w-[16%] py-3 pr-6 font-semibold">
                  Platform
                </th>
                <th scope="col" className="w-[28%] py-3 pr-6 font-semibold">
                  Works from
                </th>
                <th scope="col" className="w-[34%] py-3 pr-6 font-semibold">
                  Gives you
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Used by
                </th>
              </tr>
            </thead>
            <tbody>
              {compare.map((c) => {
                const p = platforms.find((x) => x.slug === c.slug)!;
                return (
                  <tr key={c.slug} className="border-b border-rule align-top">
                    <th scope="row" className="py-5 pr-6">
                      <Link href={p.href} className="font-serif text-xl font-bold underline decoration-orange decoration-2 underline-offset-4">
                        {p.name}
                      </Link>
                    </th>
                    <td className="py-5 pr-6 text-ink-2">{c.input}</td>
                    <td className="py-5 pr-6 text-ink-2">{c.output}</td>
                    <td className="py-5 text-ink-2">{c.who}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {platforms.map((p, i) => (
        <Section key={p.slug} tone={i % 2 === 0 ? "mist" : "white"} labelledBy={`${p.slug}-title`}>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className={i % 2 === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                <h2 id={`${p.slug}-title`} className="t-h2">
                  {p.name}
                </h2>
                {p.fullName && <p className="mt-2 text-ink-3">{p.fullName}</p>}
                <Lead className="mt-5">{p.summary}</Lead>
                <Ticks items={p.capabilities} className="mt-6" />
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <TextLink href={p.href}>Read about {p.name}</TextLink>
                  {p.signIn && (
                    <a href={p.signIn} className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                      Sign in to {p.name}
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7">
                {p.image.frame === "phone" ? (
                  <div className="flex justify-center bg-white py-10">
                    <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} className="h-auto w-[52%] max-w-[17rem]" sizes="17rem" />
                  </div>
                ) : (
                  <BrowserFrame {...p.image} sizes="(min-width: 1024px) 55vw, 100vw" />
                )}
              </div>
            </div>
          </Reveal>
        </Section>
      ))}

      <Section tone="navy" labelledBy="together-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="together-title">How they fit together</H2>
          </div>
          <ol className="space-y-8 lg:col-span-7">
            <li>
              <p className="font-semibold">RoadLogger feeds AdAMS</p>
              <p className="mt-1 text-white/70">Recordings from crews' phones go into AdAMS alongside survey vehicle video, and the defects they report become cases in the Road Operation Center.</p>
            </li>
            <li>
              <p className="font-semibold">TMC and Turnflow share the counting</p>
              <p className="mt-1 text-white/70">TMC runs on your camera network day to day. Turnflow is for a single study at an intersection, from any recording or public camera.</p>
            </li>
            <li>
              <p className="font-semibold">Where to sign in</p>
              <p className="mt-1 text-white/70">AdAMS, TMC and RoadLogger open from app.infinicitylabs.org. Turnflow has its own sign-in at turnflow.infinicitylabs.org.</p>
            </li>
          </ol>
        </div>
      </Section>

      <ClosingCta title="See a platform with your own data" lead="In a demo we walk through the platform that fits your work, and talk through what it takes to load your network or cameras." />
    </>
  );
}
