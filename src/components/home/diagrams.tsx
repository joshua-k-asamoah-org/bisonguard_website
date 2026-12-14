"use client";

import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function Card({ title, meta, children, className }: { title: string; meta?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("theme-light w-full border border-line bg-bg p-5 shadow-[0_30px_60px_-30px_rgb(18_21_27/0.45)] sm:p-6", className)}>
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <p className="text-[0.8125rem] font-semibold text-fg">{title}</p>
        {meta && <p className="font-mono text-[0.6875rem] text-fg-3">{meta}</p>}
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PCI: a segment is rated, and the marker settles on its band         */

const PCI = [
  { label: "Good", min: 86, color: "#2f9e5b" },
  { label: "Satisfactory", min: 71, color: "#7cb342" },
  { label: "Fair", min: 56, color: "#d4b21f" },
  { label: "Poor", min: 41, color: "#ee8a1f" },
  { label: "Very poor", min: 26, color: "#d9542b" },
  { label: "Serious", min: 11, color: "#b3261e" },
  { label: "Failed", min: 0, color: "#6b1a1a" },
];

export function PciDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const target = 62;
  const [v, setV] = useState(reduce ? target : 100);

  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(100, target, { duration: 2.2, delay: 0.3, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, reduce]);

  const band = PCI.find((b) => v >= b.min) ?? PCI[PCI.length - 1];
  return (
    <Card title="Pavement Condition Index" meta="ASTM D6433">
      <div ref={ref}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[0.6875rem] text-fg-3">Example segment</p>
            <p className="mt-1 font-display text-[3rem] leading-none font-semibold tracking-[-0.04em] text-fg tabular-nums">{v}</p>
          </div>
          <p className="pb-1 text-sm font-semibold" style={{ color: band.color }}>
            {band.label}
          </p>
        </div>
        <div className="relative mt-5">
          <div className="flex h-2.5 w-full flex-row-reverse">
            {PCI.map((b) => (
              <div key={b.label} className="h-full" style={{ background: b.color, width: `${b.min === 0 ? 11 : b.label === "Good" ? 15 : 15}%` }} />
            ))}
          </div>
          <span
            aria-hidden
            className="absolute -top-1.5 h-[1.375rem] w-[3px] -translate-x-1/2 bg-fg"
            style={{ left: `${v}%`, transition: reduce ? undefined : "left 60ms linear" }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[0.625rem] text-fg-3">
          <span>0</span>
          <span>100</span>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-4 text-[0.75rem] text-fg-2">
          {["Alligator cracking", "Longitudinal cracking", "Potholes", "Patching", "Raveling", "Rutting"].map((d, i) => (
            <motion.li
              key={d}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={seen ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.6 + i * 0.12, duration: 0.5, ease: EASE }}
              className="flex items-center gap-2"
            >
              <span className="h-1 w-1 bg-primary" aria-hidden />
              {d}
            </motion.li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Turning movements: twelve per intersection, drawn approach by approach */

const APPROACHES = [
  { id: "NB", rot: 0, counts: [42, 318, 67] },
  { id: "EB", rot: 90, counts: [55, 402, 38] },
  { id: "SB", rot: 180, counts: [61, 287, 49] },
  { id: "WB", rot: 270, counts: [33, 365, 72] },
];

export function TurningDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const on = seen || !!reduce;
  // Arrows for the northbound approach (entering from the bottom), rotated for the others.
  const paths = [
    { d: "M108 196 L108 150 Q108 118 76 118 L22 118", kind: "Left" },
    { d: "M116 196 L116 24", kind: "Through" },
    { d: "M124 196 L124 160 Q124 134 150 134 L198 134", kind: "Right" },
  ];
  return (
    <Card title="Turning movement count" meta="15-min intervals">
      <div ref={ref} className="grid grid-cols-[1fr_auto] items-center gap-5">
        <svg viewBox="0 0 220 220" className="w-full max-w-[13rem]" role="img" aria-label="A four-leg intersection with left, through and right movements on each approach">
          <rect x="84" y="0" width="52" height="220" fill="var(--color-surface-2)" />
          <rect x="0" y="84" width="220" height="52" fill="var(--color-surface-2)" />
          <path d="M110 0V80 M110 140V220 M0 110H80 M140 110H220" stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="6 6" />
          {APPROACHES.map((a, ai) => (
            <g key={a.id} transform={`rotate(${a.rot} 110 110)`}>
              {paths.map((p, pi) => (
                <motion.path
                  key={p.kind}
                  d={p.d}
                  fill="none"
                  stroke={ai === 0 ? "var(--color-primary)" : "var(--color-fg-3)"}
                  strokeWidth={ai === 0 ? 2.5 : 1.5}
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  animate={on ? { pathLength: 1, opacity: ai === 0 ? 1 : 0.55 } : undefined}
                  transition={{ duration: 0.9, delay: 0.2 + ai * 0.35 + pi * 0.1, ease: EASE }}
                />
              ))}
            </g>
          ))}
        </svg>
        <dl className="space-y-3 font-mono text-[0.6875rem] text-fg-3">
          {APPROACHES.map((a, i) => (
            <motion.div
              key={a.id}
              initial={reduce ? false : { opacity: 0 }}
              animate={on ? { opacity: 1 } : undefined}
              transition={{ delay: 0.5 + i * 0.35 }}
            >
              <dt className={cn("font-sans text-[0.75rem] font-semibold", i === 0 ? "text-primary" : "text-fg")}>{a.id}</dt>
              <dd className="tabular-nums">
                L {a.counts[0]} · T {a.counts[1]} · R {a.counts[2]}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
      <p className="mt-4 border-t border-line pt-3 text-[0.75rem] text-fg-3">Example peak hour. Through, left and right for each of four approaches.</p>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Conflict points at a four-leg intersection: 16 crossing, 8 merging, 8 diverging */

function conflictPoints() {
  const crossing: [number, number][] = [];
  for (const x of [92, 104, 116, 128]) for (const y of [92, 104, 116, 128]) crossing.push([x, y]);
  const merging: [number, number][] = [
    [100, 58], [120, 58], [162, 100], [162, 120], [120, 162], [100, 162], [58, 120], [58, 100],
  ];
  const diverging: [number, number][] = [
    [104, 36], [116, 36], [184, 104], [184, 116], [116, 184], [104, 184], [36, 116], [36, 104],
  ];
  return { crossing, merging, diverging };
}

export function ConflictDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const on = seen || !!reduce;
  const { crossing, merging, diverging } = conflictPoints();
  const pop = (delay: number) => ({
    initial: reduce ? false : ({ scale: 0, opacity: 0 } as const),
    animate: on ? { scale: 1, opacity: 1 } : undefined,
    transition: { delay, type: "spring" as const, stiffness: 420, damping: 22 },
  });
  return (
    <Card title="Conflict points" meta="Four-leg intersection">
      <div ref={ref} className="grid grid-cols-[1fr_auto] items-center gap-5">
        <svg viewBox="0 0 220 220" className="w-full max-w-[13rem]" role="img" aria-label="32 conflict points: 16 crossing, 8 merging and 8 diverging">
          <rect x="84" y="0" width="52" height="220" fill="var(--color-surface-2)" />
          <rect x="0" y="84" width="220" height="52" fill="var(--color-surface-2)" />
          <path d="M110 0V84 M110 136V220 M0 110H84 M136 110H220" stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="6 6" />
          {diverging.map(([x, y], i) => (
            <motion.circle key={`d${i}`} cx={x} cy={y} r="4" fill="var(--color-bg)" stroke="var(--color-fg-2)" strokeWidth="1.5" style={{ originX: `${x}px`, originY: `${y}px` }} {...pop(0.2 + i * 0.05)} />
          ))}
          {merging.map(([x, y], i) => (
            <motion.circle key={`m${i}`} cx={x} cy={y} r="4" fill="var(--color-fg-2)" style={{ originX: `${x}px`, originY: `${y}px` }} {...pop(0.6 + i * 0.05)} />
          ))}
          {crossing.map(([x, y], i) => (
            <motion.circle key={`c${i}`} cx={x} cy={y} r="4.2" fill="var(--color-primary)" style={{ originX: `${x}px`, originY: `${y}px` }} {...pop(1 + i * 0.04)} />
          ))}
          <motion.circle
            cx="116"
            cy="104"
            r="11"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="1.5"
            initial={reduce ? false : { opacity: 0 }}
            animate={on ? { opacity: [0, 1, 0.3, 1] } : undefined}
            transition={{ delay: 1.9, duration: 1.4 }}
          />
        </svg>
        <dl className="space-y-3 text-[0.75rem] text-fg-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
            <dt>Crossing</dt>
            <dd className="ml-auto pl-3 font-mono text-fg">16</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fg-2" aria-hidden />
            <dt>Merging</dt>
            <dd className="ml-auto pl-3 font-mono text-fg">8</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-fg-2" aria-hidden />
            <dt>Diverging</dt>
            <dd className="ml-auto pl-3 font-mono text-fg">8</dd>
          </div>
          <div className="flex items-center gap-2.5 border-t border-line pt-3">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-primary" aria-hidden />
            <dt>Hotspot</dt>
            <dd className="ml-auto pl-3 font-mono text-fg-3">TTC, PET</dd>
          </div>
        </dl>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Live operations: four camera tiles and a running approach count      */

const CAMS = [
  { src: "/media/products/tmc/cam-141.webp", name: "Camera 141" },
  { src: "/media/products/tmc/cam-lindbergh.webp", name: "Lindbergh" },
  { src: "/media/products/tmc/cam-shrewsbury.webp", name: "Shrewsbury" },
  { src: "/media/products/tmc/cam-jefferson.webp", name: "Jefferson" },
];

export function LiveDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(1284);
  useEffect(() => {
    if (!seen || reduce) return;
    const t = setInterval(() => setCount((c) => c + 1 + Math.floor(Math.random() * 3)), 900);
    return () => clearInterval(t);
  }, [seen, reduce]);
  return (
    <Card title="Live operations" meta="Example view">
      <div ref={ref} className="grid grid-cols-2 gap-1.5">
        {CAMS.map((c, i) => (
          <motion.figure
            key={c.name}
            className="relative aspect-[16/10] overflow-hidden bg-[#12151b]"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: EASE }}
          >
            <Image src={c.src} alt="" fill sizes="200px" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-[linear-gradient(0deg,rgb(0_0_0/0.7),transparent)] px-2 pt-4 pb-1.5 text-[0.625rem] text-white">
              <span className="anim-pulse h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              {c.name}
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <div>
          <p className="text-[0.6875rem] text-fg-3">Vehicles today</p>
          <p className="font-display text-xl font-semibold text-fg tabular-nums">{count.toLocaleString("en-US")}</p>
        </div>
        <div>
          <p className="text-[0.6875rem] text-fg-3">Mean speed</p>
          <p className="font-display text-xl font-semibold text-fg tabular-nums">31 mph</p>
        </div>
        <div>
          <p className="text-[0.6875rem] text-fg-3">Events</p>
          <p className="font-display text-xl font-semibold text-primary tabular-nums">2</p>
        </div>
      </div>
    </Card>
  );
}
