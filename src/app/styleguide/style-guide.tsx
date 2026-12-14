"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Step 2 review page. Each option redefines the same tokens the site uses,
 * so what you see here is what every page would look like.
 */

type Option = {
  id: string;
  name: string;
  note: string;
  deep: string;
  bg: string;
  surface: string;
  surface2: string;
  line: string;
  fg: string;
  fg2: string;
  fg3: string;
  steel: string;
  orange: string;
  orangeStrong: string;
};

const OPTIONS: Option[] = [
  {
    id: "current",
    name: "Current",
    note: "The redesign as it is today, #12151b with an orange accent, for comparison.",
    deep: "#0d1015",
    bg: "#12151b",
    surface: "#1a1e25",
    surface2: "#242a34",
    line: "#2c323c",
    fg: "#f2f4f7",
    fg2: "#b9c1cd",
    fg3: "#8d9aad",
    steel: "#c2d3ed",
    orange: "#ff6a13",
    orangeStrong: "#ff8640",
  },
  {
    id: "a",
    name: "A · Night survey",
    note: "A clear navy, still dark enough to feel serious. Orange close to work-zone sign orange.",
    deep: "#0a1220",
    bg: "#0e1a2e",
    surface: "#15243d",
    surface2: "#1c2e4c",
    line: "#22324f",
    fg: "#eef2f8",
    fg2: "#b4c0d4",
    fg3: "#8393ad",
    steel: "#a9c1e6",
    orange: "#ff6a13",
    orangeStrong: "#ff8a45",
  },
  {
    id: "b",
    name: "B · Asphalt",
    note: "The current ground nudged toward blue. Quietest option; the orange is burnt rather than neon.",
    deep: "#0b1019",
    bg: "#101826",
    surface: "#172133",
    surface2: "#1f2b40",
    line: "#263248",
    fg: "#f0f3f7",
    fg2: "#b7c0cf",
    fg3: "#8a96aa",
    steel: "#b6c8e4",
    orange: "#f2691b",
    orangeStrong: "#ff8240",
  },
  {
    id: "c",
    name: "C · Midnight",
    note: "The bluest option. Most ownable, but the blue becomes part of the brand, not just the ground.",
    deep: "#070f24",
    bg: "#0b1733",
    surface: "#12224a",
    surface2: "#1a2c5a",
    line: "#1f3263",
    fg: "#eef3fc",
    fg2: "#b3c2de",
    fg3: "#8597b8",
    steel: "#9fbaf0",
    orange: "#ff7a1a",
    orangeStrong: "#ff9547",
  },
];

const PCI = [
  { label: "Good", range: "86–100", color: "#2f9e5b" },
  { label: "Satisfactory", range: "71–85", color: "#7cb342" },
  { label: "Fair", range: "56–70", color: "#d4b21f" },
  { label: "Poor", range: "41–55", color: "#e88a1a" },
  { label: "Very poor", range: "26–40", color: "#d9542b" },
  { label: "Serious", range: "11–25", color: "#b3261e" },
  { label: "Failed", range: "0–10", color: "#6b1a1a" },
];

function vars(o: Option): React.CSSProperties {
  return {
    "--color-deep": o.deep,
    "--color-bg": o.bg,
    "--color-surface": o.surface,
    "--color-surface-2": o.surface2,
    "--color-line": o.line,
    "--color-fg": o.fg,
    "--color-fg-2": o.fg2,
    "--color-fg-3": o.fg3,
    "--color-primary": o.orange,
    "--color-primary-strong": o.orangeStrong,
    "--color-primary-ink": "#140a04",
    "--sg-steel": o.steel,
    background: o.bg,
    color: o.fg,
  } as React.CSSProperties;
}

function Mark({ variant, className }: { variant: "rise" | "orange" | "tile"; className?: string }) {
  const fills =
    variant === "rise"
      ? ["var(--color-fg-2)", "var(--color-fg-2)", "var(--color-primary)"]
      : variant === "orange"
        ? ["var(--color-primary)", "var(--color-primary)", "var(--color-primary)"]
        : ["var(--color-deep)", "var(--color-deep)", "var(--color-deep)"];
  const svg = (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("shrink-0", variant === "tile" ? "h-8 w-8" : className)}>
      <rect x="2" y="11.2" width="5.6" height="10.8" rx="1.2" fill={fills[0]} />
      <rect x="9.2" y="7.4" width="5.6" height="14.6" rx="1.2" fill={fills[1]} />
      <rect x="16.4" y="2" width="5.6" height="20" rx="1.2" fill={fills[2]} />
    </svg>
  );
  if (variant === "tile") return <span className="grid h-14 w-14 place-items-center bg-primary">{svg}</span>;
  return svg;
}

function Wordmark({ variant }: { variant: "rise" | "orange" | "tile" }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Mark variant={variant} className="h-9 w-9" />
      <span className="font-display text-[1.5rem] leading-none font-semibold tracking-[-0.03em] text-fg">
        InfiniCity<span className="text-fg-3"> Labs</span>
      </span>
    </span>
  );
}

function hexRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
}

/** Tone map: shadows fall to the page's deep navy, highlights to a warm paper white. */
function GradeFilter({ deep }: { deep: string }) {
  const lo = hexRgb(deep);
  const mid = hexRgb("#5d7396");
  const hi = hexRgb("#f6ead9");
  const table = (i: number) => [lo[i], mid[i], hi[i]].map((v) => v.toFixed(3)).join(" ");
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="sg-grade" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0.35" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={table(0)} />
          <feFuncG type="table" tableValues={table(1)} />
          <feFuncB type="table" tableValues={table(2)} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

/** Pavement-marking rule: a broken lane line that drifts, as if driving the survey. */
function LaneRule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("sg-lane h-[3px] w-full", className)} />;
}

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">{title}</h2>
          {note && <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-fg-3">{note}</p>}
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default function StyleGuide() {
  const [id, setId] = useState("a");
  const o = OPTIONS.find((x) => x.id === id) ?? OPTIONS[1];

  const swatches: [string, string, string][] = [
    ["Deep", o.deep, "Footer, hero ground, photo shadows"],
    ["Base", o.bg, "Page ground"],
    ["Surface", o.surface, "Panels, product UI"],
    ["Line", o.line, "Rules and borders"],
    ["Steel", o.steel, "Secondary accent, maps, data lines"],
    ["Orange", o.orange, "Actions, live data, highlights only"],
  ];

  return (
    <div style={vars(o)} className="min-h-screen transition-colors duration-500">
      <GradeFilter deep={o.deep} />
      <style>{`
        .sg-lane{background-image:linear-gradient(90deg,var(--color-primary) 0 56%,transparent 56% 100%);background-size:64px 3px;animation:sg-drive 1.6s linear infinite}
        @keyframes sg-drive{to{background-position:-64px 0}}
        @media (prefers-reduced-motion:reduce){.sg-lane{animation:none}}
        .sg-grade{position:relative;isolation:isolate;overflow:hidden}
        .sg-grade img{filter:url(#sg-grade) saturate(.75) contrast(1.05)}
        .sg-grade::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,var(--color-deep));z-index:2}
      `}</style>

      {/* Option switcher */}
      <div className="sticky top-[4.5rem] z-20 border-b border-line bg-[color-mix(in_srgb,var(--color-bg)_88%,transparent)] backdrop-blur">
        <div className="wrap flex flex-wrap items-center gap-2 py-3">
          <span className="mr-3 text-sm text-fg-3">Compare</span>
          {OPTIONS.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setId(x.id)}
              aria-pressed={x.id === id}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 border px-3 text-sm transition-colors",
                x.id === id ? "border-primary text-fg" : "border-line text-fg-2 hover:border-fg-3",
              )}
            >
              <span className="h-3 w-3" style={{ background: x.bg, boxShadow: `inset 0 0 0 1px ${x.line}` }} />
              <span className="h-3 w-3" style={{ background: x.orange }} />
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap pb-24">
        {/* Hero sample */}
        <section className="grid items-end gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="mb-6 text-sm text-fg-3">Transportation infrastructure intelligence</p>
            <h1 className="t-display max-w-[14ch]">Know the condition of every road you manage.</h1>
            <p className="t-lead mt-8 max-w-[52ch] text-fg-2">
              Automated data collection, AI-driven analysis and engineering consulting for transportation agencies and
              municipalities. We turn field data into maintenance and operations decisions you can defend.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#" className="btn btn-primary">
                Request a proposal
              </a>
              <a href="#" className="btn btn-outline">
                View our services
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="sg-grade aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/site/road-crew.webp" alt="" className="h-full w-full object-cover" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <p className="font-mono text-xs text-fg-2">SEGMENT 14-B · PCI</p>
                <p className="mt-1 font-display text-4xl font-semibold text-fg">
                  62 <span className="text-base font-medium text-primary">Fair</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <LaneRule />

        <p className="mt-10 max-w-[70ch] text-fg-2">{o.note}</p>

        <Block title="Color" note="Orange stays under about 5% of any screen. It marks what you can act on and what is live.">
          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
            {swatches.map(([name, hex, role]) => (
              <div key={name} className="bg-bg">
                <div className="h-28" style={{ background: hex, boxShadow: `inset 0 0 0 1px ${o.line}` }} />
                <div className="p-4">
                  <p className="font-medium">{name}</p>
                  <p className="font-mono text-xs text-fg-3">{hex}</p>
                  <p className="mt-2 text-sm text-fg-2">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Logo" note="Same three bars. The tallest bar carries the orange, so the mark still reads as rising.">
          <div className="grid gap-px bg-line sm:grid-cols-3">
            <div className="flex min-h-40 flex-col justify-between gap-6 bg-bg p-6">
              <Wordmark variant="rise" />
              <p className="text-sm text-fg-3">1 · Rising bar (recommended)</p>
            </div>
            <div className="flex min-h-40 flex-col justify-between gap-6 bg-bg p-6">
              <Wordmark variant="orange" />
              <p className="text-sm text-fg-3">2 · All orange</p>
            </div>
            <div className="flex min-h-40 flex-col justify-between gap-6 bg-bg p-6">
              <Mark variant="tile" />
              <p className="text-sm text-fg-3">3 · App icon and favicon</p>
            </div>
          </div>
        </Block>

        <Block title="Type" note="Schibsted Grotesk for headings, Instrument Sans for text, Geist Mono only for real measurements.">
          <div className="space-y-8">
            <p className="t-h1">Roadway data and engineering services</p>
            <p className="t-h2">A structured, four-step engagement.</p>
            <p className="t-h3">Pavement condition surveys</p>
            <p className="t-lead max-w-[60ch] text-fg-2">
              Network-level pavement condition data for maintenance planning and capital programming.
            </p>
            <p className="max-w-[65ch] text-fg-2">
              Roadway video is processed by AI models that detect and quantify surface distresses, producing a Pavement
              Condition Index for every segment, reviewed by our engineers before delivery.
            </p>
            <p className="font-mono text-sm text-fg-3">PCI 62 · MUTCD R3-7 · TMC 15-min · FHWA class 9</p>
          </div>
        </Block>

        <Block title="Actions" note="One orange button per view. Everything else is outline or a text link.">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="btn btn-primary">
              Request a proposal
            </a>
            <a href="#" className="btn btn-outline">
              Schedule a platform demo
            </a>
            <a href="#" className="text-link">
              Read the Fargo case study
            </a>
            <span className="status text-primary">Live</span>
          </div>
        </Block>

        <Block title="Data" note="Condition colors follow the PCI scale. They are data colors, kept apart from the brand orange.">
          <div className="flex h-12 w-full">
            {PCI.map((p) => (
              <div key={p.label} className="flex-1" style={{ background: p.color }} title={`${p.label} ${p.range}`} />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 text-xs text-fg-3">
            {PCI.map((p) => (
              <div key={p.label}>
                <p className="text-fg-2">{p.label}</p>
                <p className="font-mono">{p.range}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block
          title="Photo grade"
          note="Every photo, ours or stock, gets the same grade: navy shadows, a warm lift in the highlights. It makes mixed sources look like one shoot."
        >
          <div className="grid gap-px bg-line sm:grid-cols-2">
            <figure className="bg-bg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/site/interchange.webp" alt="" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="p-3 text-sm text-fg-3">Original</figcaption>
            </figure>
            <figure className="bg-bg">
              <div className="sg-grade aspect-[3/2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/site/interchange.webp" alt="" className="h-full w-full object-cover" />
  
              </div>
              <figcaption className="p-3 text-sm text-fg-3">Graded</figcaption>
            </figure>
          </div>
        </Block>

        <Block title="Signature" note="The lane line is the one recurring device: section breaks, loading, and the progress line in the hero survey sequence.">
          <LaneRule />
        </Block>
      </div>
    </div>
  );
}
