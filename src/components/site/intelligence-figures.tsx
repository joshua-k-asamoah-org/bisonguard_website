/**
 * The diagrams on the transportation intelligence page: conflict points at a
 * four-leg intersection, a coordinated corridor and a pavement life cycle.
 * Labels inside the drawings are larger on phones, where the drawing shrinks.
 */
import { cn } from "@/lib/utils";

const GREEN = "#3a7a44";
const RED = "#c04a33";

function Frame({ left, right, legend, dark = false, children }: { left: string; right: string; legend: React.ReactNode; dark?: boolean; children: React.ReactNode }) {
  return (
    <figure className={cn("flex flex-col gap-4 p-5 sm:p-7", dark ? "bg-navy text-white/75" : "border border-rule bg-white text-ink-2")}>
      <p className="flex flex-wrap justify-between gap-2 font-mono text-xs tracking-[0.1em] uppercase">
        <span>{left}</span>
        <span>{right}</span>
      </p>
      {children}
      <figcaption className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[0.8125rem]">{legend}</figcaption>
    </figure>
  );
}

function Key({ mark, children }: { mark: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className={cn("inline-block", mark)} />
      {children}
    </span>
  );
}

const grid = [172, 189, 211, 228];
const merging = [[220, 146], [220, 126], [180, 254], [180, 274], [254, 220], [274, 220], [146, 180], [126, 180]];
const diverging = [[180, 138], [180, 118], [220, 262], [220, 282], [262, 180], [282, 180], [138, 220], [118, 220]];

/** The 32 vehicle conflict points of a four-leg intersection: 16 crossing, 8 merging, 8 diverging. */
export function ConflictPointsFigure() {
  return (
    <Frame
      dark
      left="Conflict points"
      right="Four-leg intersection"
      legend={
        <>
          <Key mark="h-[11px] w-[11px] rounded-full bg-orange">16 crossing</Key>
          <Key mark="h-[11px] w-[11px] rounded-full bg-[#3ddc97]">8 merging</Key>
          <Key mark="h-[11px] w-[11px] rounded-full border-2 border-white">8 diverging</Key>
        </>
      }
    >
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Four-leg intersection with its 32 vehicle conflict points: 16 crossing, 8 merging and 8 diverging, with one example hotspot circled"
        className="mx-auto block h-auto w-full max-w-[24rem]"
      >
        <path d="M160 0h80v400h-80zM0 160h400v80H0z" className="fill-navy-3" />
        <path d="M200 0V150M200 250V400M0 200H150M250 200H400" stroke="#64718f" strokeWidth="2" strokeDasharray="10 8" />
        <g className="fill-orange">{grid.flatMap((y) => grid.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" />))}</g>
        <g fill="#3ddc97">
          {merging.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" />
          ))}
        </g>
        <g fill="none" stroke="#fff" strokeWidth="2">
          {diverging.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
          ))}
        </g>
        <circle cx="189" cy="211" r="17" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M202 224 296 318" stroke="#fff" strokeWidth="1.5" />
        <text x="292" y="338" fill="#fff" className="text-[17px] font-medium sm:text-[14px]">
          Hotspot
        </text>
        <text x="292" y="357" fill="#fff" fillOpacity="0.7" className="text-[16px] sm:text-[13px]">
          example
        </text>
      </svg>
    </Frame>
  );
}

// One signal cycle is 150 units wide with 85 of green; each signal starts 30 later than the one before it.
const signals = [5, 4, 3, 2, 1].map((n, i) => ({ n, y: 60 + i * 70, start: -80 + i * 30 }));
const cycles = [0, 150, 300, 450, 600];

/** Time-space diagram: five coordinated signals with a green band running through them. */
export function CorridorFigure() {
  return (
    <Frame
      left="Corridor progression"
      right="Time-space diagram"
      legend={
        <>
          <Key mark="h-2 w-[18px] bg-[#3a7a44]">Green</Key>
          <Key mark="h-2 w-[18px] bg-[#c04a33]">Red</Key>
          <Key mark="h-3 w-[18px] bg-[#3a7a44]/20">Green band</Key>
          <Key mark="w-[18px] border-t-2 border-dashed border-navy">Vehicle path</Key>
        </>
      }
    >
      <svg
        viewBox="0 0 580 388"
        role="img"
        aria-label="Time-space diagram of a five-intersection corridor: coordinated green bands let traffic progress through every signal"
        className="block h-auto w-full"
      >
        <defs>
          <clipPath id="corridor-clip">
            <rect x="70" y="40" width="470" height="320" />
          </clipPath>
        </defs>
        <g clipPath="url(#corridor-clip)">
          {cycles.slice(0, 4).map((c) => (
            <polygon key={c} points={`${c - 68},60 ${c - 13},60 ${c + 107},340 ${c + 52},340`} fill={GREEN} fillOpacity="0.14" />
          ))}
          {signals.map((s) => (
            <g key={s.n}>
              <rect x="70" y={s.y - 4} width="470" height="8" fill={RED} />
              {cycles.map((c) => (
                <rect key={c} x={s.start + c} y={s.y - 4} width="85" height="8" fill={GREEN} />
              ))}
            </g>
          ))}
          {[109, 259, 409].map((x) => (
            <path key={x} d={`M${x} 60 ${x + 120} 340`} className="stroke-navy" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 5" />
          ))}
        </g>
        <g className="fill-ink-2 text-[20px] sm:text-[13px]">
          {signals.map((s) => (
            <text key={s.n} x="60" y={s.y + 5} textAnchor="end">
              Int {s.n}
            </text>
          ))}
          <text x="540" y="382" textAnchor="end">
            Time →
          </text>
        </g>
        <path d="M70 362H540" stroke="#c9cdd4" />
      </svg>
    </Frame>
  );
}

const bands = [
  { name: "Good", y: 30, fill: GREEN, text: "#2f6638", opacity: 0.08 },
  { name: "Fair", y: 110, fill: "#e5c24e", text: "#7a5f0c", opacity: 0.12 },
  { name: "Poor", y: 190, fill: RED, text: "#a23b27", opacity: 0.08 },
];

/** Illustrative condition curve: a road treated in time against one left until it fails. */
export function LifeCycleFigure() {
  return (
    <Frame
      left="Pavement life cycle"
      right="Illustrative"
      legend={
        <>
          <Key mark="w-5 border-t-[3px] border-orange-btn">Treated at the right time</Key>
          <Key mark="w-5 border-t-[3px] border-dashed border-ink-3">Left until it fails</Key>
        </>
      }
    >
      <svg
        viewBox="0 0 540 302"
        role="img"
        aria-label="Illustrative pavement condition over time: a road treated early stays in good condition much longer than an untreated road, which declines into poor condition and needs reconstruction"
        className="block h-auto w-full"
      >
        {bands.map((b) => (
          <g key={b.name}>
            <rect x="60" y={b.y} width="460" height="80" fill={b.fill} fillOpacity={b.opacity} />
            <text x="510" y={b.y + 22} textAnchor="end" fill={b.text} className="text-[20px] font-semibold sm:text-[13px]">
              {b.name}
            </text>
          </g>
        ))}
        <path d="M60 30V270H520" fill="none" stroke="#9ca3af" />
        <path d="M60 40C190 48 290 80 350 140 390 180 440 240 505 262" fill="none" className="stroke-ink-3" strokeWidth="3" strokeDasharray="7 6" />
        <path d="M60 40C140 44 200 56 240 70V46C330 52 420 70 505 104" fill="none" className="stroke-orange-btn" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="240" cy="70" r="6" className="fill-orange-btn" />
        <circle cx="505" cy="262" r="6" className="fill-ink-3" />
        <g className="text-[20px] font-semibold sm:text-[14px]">
          <text x="240" y="36" className="fill-orange-btn">
            Timely treatment
          </text>
          <text x="440" y="261" textAnchor="end" className="fill-ink-2">
            Costly reconstruction
          </text>
        </g>
        <g className="fill-ink-2 text-[20px] sm:text-[13px]">
          <text x="38" y="150" textAnchor="middle" transform="rotate(-90 38 150)">
            Condition
          </text>
          <text x="520" y="294" textAnchor="end">
            Time →
          </text>
        </g>
      </svg>
    </Frame>
  );
}
