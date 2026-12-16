import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrowserFrame, ClosingCta, H2, Section, TextLink, Ticks } from "@/components/site/ui";
import { Fan, StackCards } from "@/components/site/patterns";
import { Phone } from "@/components/site/devices";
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
          <Fan
            className="relative aspect-[16/9] sm:aspect-[16/8]"
            items={[
              {
                cls: "absolute top-[14%] left-0 z-10 w-[44%]",
                to: { x: "45%", y: "10%", r: -6 },
                node: <Image src="/media/products/tmc/card-analysis.webp" alt="TMC analysis summary for a highway camera" width={1456} height={908} sizes="45vw" className="h-auto w-full border border-rule shadow-frame" />,
              },
              {
                cls: "absolute top-[18%] right-0 z-10 w-[44%]",
                to: { x: "-45%", y: "8%", r: 6 },
                node: (
                  <Image
                    src="/media/products/turnflow/camera9-annotated.webp"
                    alt="Turnflow annotated output for an intersection count"
                    width={1920}
                    height={1080}
                    sizes="45vw"
                    className="h-auto w-full border border-rule shadow-frame"
                  />
                ),
              },
              {
                cls: "absolute top-0 left-[19%] z-20 w-[56%]",
                to: { x: "0%", y: "14%", r: 0 },
                node: (
                  <Image
                    src="/images/real/adams-assets-map-fargo.webp"
                    alt="The AdAMS assets map of Fargo with a sign record open"
                    width={1293}
                    height={714}
                    sizes="60vw"
                    className="h-auto w-full border border-rule shadow-frame"
                  />
                ),
              },
              {
                cls: "absolute top-[28%] right-[13%] z-30 w-[15%]",
                to: { x: "-120%", y: "20%", r: 10 },
                node: <Phone className="w-full" />,
              },
            ]}
          />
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
            <tbody data-reveal="stagger" suppressHydrationWarning>
              {compare.map((c, i) => {
                const p = platforms.find((x) => x.slug === c.slug)!;
                return (
                  <tr key={c.slug} style={{ ["--i" as string]: i }} className="border-b border-rule align-top transition-colors duration-300 hover:bg-mist">
                    <th scope="row" className="py-5 pr-6 pl-3">
                      <Link href={p.href} className="ulink font-serif text-xl font-bold">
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

      {/* The four platforms, as cards that stack while you scroll */}
      <section aria-labelledby="four-title" className="bg-mist py-20 text-ink [color-scheme:light] lg:py-28">
        <div className="wrap">
          <H2 id="four-title">One card per platform</H2>
          <StackCards
            className="mt-12"
            cards={platforms.map((p, i) => ({
              key: p.slug,
              tone: i % 2 === 0 ? "white" : "navy",
              node: (
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <h3 id={`${p.slug}-title`} className="font-serif text-[2.25rem] leading-none font-bold sm:text-[2.75rem]">
                      {p.name}
                    </h3>
                    {p.fullName && <p className={i % 2 ? "mt-2 text-white/60" : "mt-2 text-ink-3"}>{p.fullName}</p>}
                    <p className={i % 2 ? "mt-5 text-[1.0625rem] leading-relaxed text-white/80" : "mt-5 text-[1.0625rem] leading-relaxed text-ink-2"}>{p.summary}</p>
                    <Ticks items={p.capabilities} tone={i % 2 ? "navy" : "white"} className="mt-6" />
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <TextLink href={p.href} tone={i % 2 ? "navy" : "white"}>
                        Read about {p.name}
                      </TextLink>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    {p.image.frame === "phone" ? (
                      <div className="flex justify-center py-4">
                        <Phone className="w-[13rem] sm:w-[15rem]" />
                      </div>
                    ) : (
                      <BrowserFrame {...p.image} tone={i % 2 ? "navy" : "white"} sizes="(min-width: 1024px) 50vw, 100vw" />
                    )}
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* How they connect: lines draw between the platforms */}
      <Section tone="navy" labelledBy="together-title">
        <H2 id="together-title">How they fit together</H2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {[
            { a: "RoadLogger", b: "AdAMS", t: "RoadLogger feeds AdAMS", d: "Recordings from crews' phones go into AdAMS alongside survey vehicle video, and the defects they report become cases in the Road Operation Center." },
            { a: "TMC", b: "Turnflow", t: "TMC and Turnflow share the counting", d: "TMC runs on your camera network day to day. Turnflow is for a single study at an intersection, from any recording or public camera." },
          ].map((l, i) => (
            <div key={l.t} data-reveal="draw" suppressHydrationWarning>
              <div className="flex items-center">
                <span className="border border-white/25 px-4 py-3 font-serif text-xl font-bold">{l.a}</span>
                <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="h-3 flex-1">
                  <path className="draw" pathLength={1} style={{ ["--i" as string]: i * 2 }} d="M0 6 H192" stroke="#ff5f1f" strokeWidth="2" fill="none" />
                  <path className="pop" style={{ ["--i" as string]: 20 + i * 2 }} d="M186 1 L198 6 L186 11 Z" fill="#ff5f1f" />
                </svg>
                <span className="bg-white px-4 py-3 font-serif text-xl font-bold text-ink">{l.b}</span>
              </div>
              <p className="mt-6 text-lg font-semibold">{l.t}</p>
              <p className="mt-2 leading-relaxed text-white/70">{l.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-[44rem] border-t border-white/15 pt-8 text-white/70">
          AdAMS, TMC and RoadLogger open from app.infinicitylabs.org. Turnflow has its own sign-in at turnflow.infinicitylabs.org.
        </p>
      </Section>

      <ClosingCta title="See a platform with your own data" lead="In a demo we walk through the platform that fits your work, and talk through what it takes to load your network or cameras." />
    </>
  );
}
