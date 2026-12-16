/**
 * Figures drawn from published standards, used across the services pages.
 * Each one shows a real scale or count, never decoration.
 */
import { cn } from "@/lib/utils";

/** Pavement Condition Index bands, as rated under ASTM D6433. */
export const pciBands = [
  { name: "Good", range: "86–100", from: 86, to: 100, color: "#1f7a3c" },
  { name: "Satisfactory", range: "71–85", from: 71, to: 85, color: "#76b043" },
  { name: "Fair", range: "56–70", from: 56, to: 70, color: "#e9c234" },
  { name: "Poor", range: "41–55", from: 41, to: 55, color: "#e8892b" },
  { name: "Very Poor", range: "26–40", from: 26, to: 40, color: "#cf3f2a" },
  { name: "Serious", range: "11–25", from: 11, to: 25, color: "#8c1d1d" },
  { name: "Failed", range: "0–10", from: 0, to: 10, color: "#5b606b" },
];

export const asphaltDistresses = [
  "Alligator (fatigue) cracking",
  "Longitudinal and transverse cracking",
  "Block cracking",
  "Potholes",
  "Patching and utility cuts",
  "Raveling",
  "Rutting",
];

/** The PCI scale as a ruled table with a colour swatch per band. */
export function PciScale({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <figure className={className}>
      <figcaption className={cn("flex items-baseline justify-between text-base font-medium", dark ? "text-white" : "text-ink")}>
        <span>Pavement Condition Index</span>
        <span className={cn("font-normal", dark ? "text-white/60" : "text-ink-3")}>0 to 100, ASTM D6433</span>
      </figcaption>
      <ol data-reveal="stagger" suppressHydrationWarning className={cn("mt-4 border-t", dark ? "border-white/15" : "border-rule")}>
        {pciBands.map((b, i) => (
          <li key={b.name} style={{ ["--i" as string]: i }} className={cn("grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b py-2.5", dark ? "border-white/15" : "border-rule")}>
            <span aria-hidden className="h-4 w-full" style={{ background: b.color }} />
            <span className={cn("text-[0.9375rem] font-medium", dark ? "text-white" : "text-ink")}>{b.name}</span>
            <span className={cn("font-mono text-[0.9375rem]", dark ? "text-white/70" : "text-ink-2")}>{b.range}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** The same scale as one horizontal bar from 0 to 100. */
export function PciBar({ className }: { className?: string }) {
  const bands = [...pciBands].reverse();
  return (
    <div className={className}>
      <div className="flex h-3 w-full" aria-hidden>
        {bands.map((b) => (
          <span key={b.name} style={{ background: b.color, width: `${b.to - b.from + 1}%` }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-xs text-ink-3" aria-hidden>
        <span>0</span>
        <span>25</span>
        <span>50</span>
        <span>75</span>
        <span>100</span>
      </div>
    </div>
  );
}

/** FHWA vehicle classification, 13 categories. */
export const fhwaClasses = [
  "Motorcycles",
  "Passenger cars",
  "Other two-axle, four-tire single-unit vehicles",
  "Buses",
  "Two-axle, six-tire single-unit trucks",
  "Three-axle single-unit trucks",
  "Four or more axle single-unit trucks",
  "Four or fewer axle single-trailer trucks",
  "Five-axle single-trailer trucks",
  "Six or more axle single-trailer trucks",
  "Five or fewer axle multi-trailer trucks",
  "Six-axle multi-trailer trucks",
  "Seven or more axle multi-trailer trucks",
];

/**
 * The twelve turning movements at a four-leg intersection: each approach
 * (northbound, southbound, eastbound, westbound) turns left, goes through or
 * turns right. Arrows are drawn for each approach in its own lane.
 */
export function TurningMovements({ className, dark = false }: { className?: string; dark?: boolean }) {
  const road = dark ? "#2a2f3b" : "#e6e8ec";
  const edge = dark ? "rgba(255,255,255,0.25)" : "#c9ced6";
  const ink = dark ? "#ffffff" : "#12151c";
  const muted = dark ? "rgba(255,255,255,0.6)" : "#5f6776";
  // One approach drawn for northbound (coming up from the bottom, right-hand lane),
  // then rotated for the other three.
  const approach = (
    <g>
      {/* through */}
      <path className="draw" pathLength={1} d="M212 330 V170" stroke={ink} strokeWidth="2.5" fill="none" markerEnd="url(#tm-arrow)" />
      {/* left */}
      <path className="draw" pathLength={1} d="M212 330 V232 Q212 175 155 175 H100" stroke={ink} strokeWidth="2.5" fill="none" markerEnd="url(#tm-arrow)" />
      {/* right */}
      <path className="draw" pathLength={1} d="M212 330 V262 Q212 238 236 238 H300" stroke="#ff5f1f" strokeWidth="2.5" fill="none" markerEnd="url(#tm-arrow-o)" />
    </g>
  );
  return (
    <figure className={className} data-reveal="draw" suppressHydrationWarning>
      <svg viewBox="0 0 400 400" role="img" aria-labelledby="tm-title" className="h-auto w-full">
        <title id="tm-title">
          A four-leg intersection with twelve movements: left, through and right for the northbound, southbound, eastbound and westbound approaches
        </title>
        <defs>
          <marker id="tm-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={ink} />
          </marker>
          <marker id="tm-arrow-o" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#ff5f1f" />
          </marker>
        </defs>
        <rect x="150" y="0" width="100" height="400" fill={road} />
        <rect x="0" y="150" width="400" height="100" fill={road} />
        <path d="M150 0 V150 H0 M250 0 V150 H400 M150 400 V250 H0 M250 400 V250 H400" stroke={edge} strokeWidth="1.5" fill="none" />
        <path d="M200 0 V140 M200 260 V400 M0 200 H140 M260 200 H400" stroke={edge} strokeWidth="1.5" strokeDasharray="8 8" fill="none" />
        {[0, 90, 180, 270].map((r) => (
          <g key={r} transform={`rotate(${r} 200 200)`} opacity={r === 0 ? 1 : 0.55} style={{ ["--i" as string]: r / 90 }}>
            {approach}
          </g>
        ))}
        <g fontFamily="var(--font-plex)" fontSize="15" fontWeight="600" fill={muted} textAnchor="middle">
          <text x="212" y="392">NB</text>
          <text x="188" y="20">SB</text>
          <text x="22" y="218">EB</text>
          <text x="378" y="190">WB</text>
        </g>
      </svg>
    </figure>
  );
}

/**
 * Conflict points at a four-leg intersection with two-way approaches:
 * 16 crossing, 8 merging and 8 diverging, 32 in all.
 */
export function ConflictPoints({ className, dark = false }: { className?: string; dark?: boolean }) {
  const road = dark ? "#2a2f3b" : "#e6e8ec";
  const edge = dark ? "rgba(255,255,255,0.25)" : "#c9ced6";
  const label = dark ? "#ffffff" : "#12151c";
  // Crossing points: a 4 x 4 grid where the through and left paths cross inside the box.
  const crossing: [number, number][] = [];
  for (const x of [164, 188, 212, 236]) for (const y of [164, 188, 212, 236]) crossing.push([x, y]);
  // Merging and diverging: two on each leg, at the mouth of the intersection.
  const merging: [number, number][] = [
    [178, 140], [222, 260], [140, 222], [260, 178],
    [190, 128], [210, 272], [128, 210], [272, 190],
  ];
  const diverging: [number, number][] = [
    [222, 140], [178, 260], [140, 178], [260, 222],
    [234, 128], [166, 272], [128, 166], [272, 234],
  ];
  return (
    <figure className={className} data-reveal="draw" suppressHydrationWarning>
      <svg viewBox="0 0 400 400" role="img" aria-labelledby="cp-title" className="h-auto w-full">
        <title id="cp-title">Conflict points at a four-leg intersection: 16 crossing, 8 merging and 8 diverging</title>
        <rect x="150" y="0" width="100" height="400" fill={road} />
        <rect x="0" y="150" width="400" height="100" fill={road} />
        <path d="M150 0 V150 H0 M250 0 V150 H400 M150 400 V250 H0 M250 400 V250 H400" stroke={edge} strokeWidth="1.5" fill="none" />
        <path d="M200 0 V120 M200 280 V400 M0 200 H120 M280 200 H400" stroke={edge} strokeWidth="1.5" strokeDasharray="8 8" fill="none" />
        {crossing.map(([x, y], i) => (
          <circle key={`c${i}`} className="pop" style={{ ["--i" as string]: i }} cx={x} cy={y} r="6" fill="#ff5f1f" />
        ))}
        {merging.map(([x, y], i) => (
          <rect key={`m${i}`} className="pop" style={{ ["--i" as string]: 16 + i }} x={x - 5} y={y - 5} width="10" height="10" fill={label} />
        ))}
        {diverging.map(([x, y], i) => (
          <path key={`d${i}`} className="pop" style={{ ["--i" as string]: 24 + i }} d={`M${x} ${y - 6} L${x + 6} ${y + 5} L${x - 6} ${y + 5} Z`} fill="none" stroke={label} strokeWidth="2" />
        ))}
      </svg>
      <figcaption className={cn("mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base", dark ? "text-white/75" : "text-ink-2")}>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-3 w-3 rounded-full bg-orange" />16 crossing
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className={cn("h-3 w-3", dark ? "bg-white" : "bg-ink")} />8 merging
        </span>
        <span className="inline-flex items-center gap-2">
          <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3">
            <path d="M6 1 L11 11 L1 11 Z" fill="none" stroke={label} strokeWidth="1.6" />
          </svg>
          8 diverging
        </span>
      </figcaption>
    </figure>
  );
}

/* ───────────── FHWA vehicle classes, drawn to one scale ─────────────
   Side views facing right, in feet (1 unit = 1 ft), ground at y = 14.
   Each drawing has the axle count of its class. */
type Veh = { len: number; top: number; body: string; detail?: string; wheels: number[]; r?: number; links?: string };

const cab = (c: number) => `M${c} 12.6 L${c} 3.4 L${c + 4.6} 3.4 L${c + 6.8} 7.6 L${c + 6.8} 12.6 Z`;
const box = (a: number, b: number, top = 1, bottom = 11) => `M${a} ${bottom} L${a} ${top} L${b} ${top} L${b} ${bottom} Z`;

const vehicles: Veh[] = [
  // 1 Motorcycle
  {
    len: 7.4,
    top: 8.6,
    body: "M1.3 12.9 L3.3 12.2 H4.9 L6.1 12.9 M3.3 12.2 L3.7 10.4 M0.9 10.6 L3.7 10.4 Q4.3 9.6 5.3 9.9 M6.1 12.9 L5.3 9.3 L4.7 8.8 M0.3 11.4 Q1.3 10.4 2.4 11.2",
    detail: "M3.5 11.1 H4.7 V12.1 M5.8 9.9 L6.4 10.2",
    wheels: [1.3, 6.1],
    r: 1.1,
  },
  // 2 Passenger car
  {
    top: 6.8,
    len: 15,
    body: "M0.3 12.6 L0.3 10.4 Q0.5 9.6 2 9.4 L4 9.2 L5.8 7 L10 7 L12 9.2 L14.2 9.6 Q14.8 10 14.8 11 L14.8 12.6 Z",
    detail: "M7.9 7 L7.9 9.2",
    wheels: [3, 12],
    r: 1.2,
  },
  // 3 Pickup, van and other two-axle four-tire vehicles
  {
    len: 18.4,
    top: 6.2,
    body: "M0.4 12.6 V9.4 H8 V6.8 Q8 6.4 8.4 6.4 H12.2 L14.4 9.2 L17.2 9.6 Q18 9.8 18 10.8 V12.6 Z",
    detail: "M8.9 7.2 H11.8 L13.3 9.1 H8.9 Z",
    wheels: [3.4, 14.6],
    r: 1.3,
  },
  // 4 Bus
  {
    top: 2.8,
    len: 40,
    body: "M0.3 12.8 L0.3 3.6 Q0.3 3 1 3 L38.8 3 Q39.7 3 39.7 4.2 L39.7 12.8 Z",
    detail: "M2 4.4 H35.6 V7.4 H2 Z M6.5 4.4 V7.4 M11 4.4 V7.4 M15.5 4.4 V7.4 M20 4.4 V7.4 M24.5 4.4 V7.4 M29 4.4 V7.4 M36.6 4.4 H38.6 V12 H36.6 Z",
    wheels: [9, 33],
  },
  // 5 Two-axle, six-tire single-unit truck
  { len: 26.4, top: 2.2, body: `${box(0.3, 19.6, 2.4, 12.6)} ${cab(19.4)}`, wheels: [5.5, 22.6] },
  // 6 Three-axle single-unit truck
  { len: 28, top: 3.2, body: `${box(0.3, 20.4, 5, 12.4)} ${cab(21)}`, wheels: [4, 7.6, 24.4] },
  // 7 Four or more axle single-unit truck
  { len: 32, top: 3.2, body: `${box(0.3, 23.6, 4.4, 12.4)} ${cab(24.4)}`, wheels: [3.5, 7.1, 11.2, 28] },
  // 8 Four or fewer axle single-trailer truck
  { len: 49.6, top: 0.8, body: `${box(0.3, 40)} ${cab(42.6)}`, links: "M36 12.4 H49.4", wheels: [4, 39.4, 46] },
  // 9 Five-axle single-trailer truck
  { len: 67.6, top: 0.8, body: `${box(0.3, 53)} ${cab(60.6)}`, links: "M50 12.4 H67.4", wheels: [4, 7.6, 52.6, 56.2, 64] },
  // 10 Six or more axle single-trailer truck
  { len: 67.6, top: 0.8, body: `${box(0.3, 53)} ${cab(60.6)}`, links: "M50 12.4 H67.4", wheels: [3.5, 7.1, 10.7, 52.6, 56.2, 64] },
  // 11 Five or fewer axle multi-trailer truck
  { len: 72.4, top: 0.8, body: `${box(0.3, 28)} ${box(30.5, 58.5)} ${cab(65.4)}`, links: "M26 12.4 H30.5 M55 12.4 H72.2", wheels: [4, 26, 34.5, 59, 68.8] },
  // 12 Six-axle multi-trailer truck
  { len: 73.4, top: 0.8, body: `${box(0.3, 28)} ${box(30.5, 58.5)} ${cab(66.4)}`, links: "M26 12.4 H30.5 M55 12.4 H73.2", wheels: [4, 26, 34.5, 57.6, 61.2, 69.8] },
  // 13 Seven or more axle multi-trailer truck
  {
    len: 103.6,
    top: 0.8,
    body: `${box(0.3, 28)} ${box(30.5, 58.5)} ${box(61, 89)} ${cab(96.6)}`,
    links: "M26 12.4 H30.5 M56.5 12.4 H61 M85.5 12.4 H103.4",
    wheels: [4, 26, 34.5, 56.5, 65, 88, 91.6, 100],
  },
];

/** One FHWA class drawn as a side view. `scale` is pixels per foot. */
export function FhwaVehicle({ cls, scale = 4, className }: { cls: number; scale?: number; className?: string }) {
  const v = vehicles[cls - 1];
  const r = v.r ?? 1.6;
  return (
    <svg
      viewBox={`0 ${v.top} ${v.len} ${14.4 - v.top}`}
      width={v.len * scale}
      height={(14.4 - v.top) * scale}
      className={cn("block h-auto max-w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d={v.body} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      {v.detail && <path d={v.detail} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.6} />}
      {v.links && <path d={v.links} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
      {v.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={14 - r} r={r} fill="var(--veh-bg, #fff)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          <circle cx={x} cy={14 - r} r={r * 0.35} className="fill-orange" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/* ───────────── FHWA classes, grouped into bands, for dark grounds ───────────── */
export const fhwaBands = [
  // Buses share the first row but keep their own scale, so the light vehicles stay legible.
  { label: "Light vehicles and buses", classes: [1, 2, 3, 4], scaleGroups: [[1, 2, 3], [4]] },
  { label: "Single-unit trucks", classes: [5, 6, 7] },
  { label: "Single-trailer trucks", classes: [8, 9, 10] },
  { label: "Multi-trailer trucks", classes: [11, 12, 13] },
];

/**
 * One class drawn inside a box shared by its band: every drawing in a band has
 * the same viewBox, so they stand on one ground line at one scale, and the
 * longest vehicle of the band fills the width.
 */
function BandVehicle({ cls, boxLen, boxTop }: { cls: number; boxLen: number; boxTop: number }) {
  const v = vehicles[cls - 1];
  const r = v.r ?? 1.6;
  const pad = 1.2;
  const x0 = (boxLen - v.len) / 2;
  return (
    <svg
      viewBox={`${-pad} ${boxTop - 0.6} ${boxLen + pad * 2} ${14.4 - boxTop + 1.2}`}
      className="block h-auto w-full"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d={`M${-pad} 14.2 H${boxLen + pad}`} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.18} />
      <g transform={`translate(${x0} 0)`}>
        <path d={v.body} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        {v.detail && <path d={v.detail} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.55} />}
        {v.links && <path d={v.links} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
        {v.wheels.map((x) => (
          <g key={x} className="text-orange">
            <circle cx={x} cy={14 - r} r={r} fill="var(--color-navy, #12151c)" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
            <circle cx={x} cy={14 - r} r={r * 0.32} fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** The 13 FHWA classes in five bands, as cards on a navy ground. */
export function FhwaBands({ className }: { className?: string }) {
  return (
    <div className={cn("divide-y divide-white/10 border-y border-white/10", className)}>
      {fhwaBands.map((band) => {
        const groups: number[][] = "scaleGroups" in band && band.scaleGroups ? band.scaleGroups : [band.classes];
        const boxFor = (c: number) => {
          const vs = (groups.find((g) => g.includes(c)) ?? band.classes).map((k) => vehicles[k - 1]);
          return { boxLen: Math.max(...vs.map((v) => v.len)), boxTop: Math.min(...vs.map((v) => v.top)) };
        };
        return (
          <div key={band.label} className="grid gap-5 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
            <p className="text-[0.9375rem] font-medium text-white/70 lg:col-span-3 lg:pt-5">
              {band.label}
              <span className="ml-2 font-mono text-white/40">
                {band.classes.length > 1 ? `${band.classes[0]}–${band.classes[band.classes.length - 1]}` : band.classes[0]}
              </span>
            </p>
            <ul data-reveal="stagger" suppressHydrationWarning className={cn("grid gap-4 sm:grid-cols-2 lg:col-span-9", band.classes.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
              {band.classes.map((c, i) => (
                <li
                  key={c}
                  style={{ ["--i" as string]: i }}
                  className="lift flex flex-col border border-white/10 bg-white/[0.03] p-4 text-white sm:p-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div className="flex min-h-[5rem] items-end sm:min-h-[6.5rem]">
                    <BandVehicle cls={c} boxLen={boxFor(c).boxLen} boxTop={boxFor(c).boxTop} />
                  </div>
                  <p className="mt-5 font-serif text-[1.5rem] leading-none text-orange">{c}</p>
                  <p className="mt-2 text-[0.9375rem] leading-snug font-medium text-white">{fhwaClasses[c - 1]}</p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
