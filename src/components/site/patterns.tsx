"use client";

/**
 * Section patterns for round 6. Each one has its own layout and its own motion,
 * so pages can mix them instead of repeating text-beside-screenshot.
 * Everything renders visible on the server; motion is added on top.
 */
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/motion";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* ───────────────────────── Sticky story ─────────────────────────
   Steps scroll past on one side while the picture on the other stays pinned and
   changes with the step in view. A line fills as the reader goes. */
export type StoryStep = { title: string; text: React.ReactNode; media: React.ReactNode; extra?: React.ReactNode };

export function StickyStory({ steps, tone = "white", className }: { steps: StoryStep[]; tone?: "white" | "navy" | "mist"; className?: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.55", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const dark = tone === "navy";

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-16", className)}>
      <ol ref={list} className="relative lg:col-span-5">
        <span aria-hidden className={cn("absolute top-0 bottom-0 left-[0.6875rem] hidden w-px lg:block", dark ? "bg-white/15" : "bg-ink/15")} />
        <motion.span
          aria-hidden
          className="absolute top-0 bottom-0 left-[0.6875rem] hidden w-px origin-top bg-orange lg:block"
          style={reduce ? undefined : { scaleY: fill }}
        />
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="relative flex flex-col justify-center py-10 lg:min-h-[72vh] lg:py-0 lg:pl-14"
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-1/2 left-0 hidden h-[1.375rem] w-[1.375rem] -translate-y-1/2 items-center justify-center border-2 transition-colors duration-500 lg:flex",
                i <= active ? "border-orange bg-orange" : dark ? "border-white/30 bg-navy" : "border-ink/25 bg-white",
              )}
            />
            <div className="mb-6 lg:hidden">{s.media}</div>
            <p className={cn("font-serif text-[3.5rem] leading-none font-normal transition-colors duration-500", i === active ? "text-orange" : dark ? "text-white/25" : "text-ink/20")}>
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={cn("mt-4 font-serif text-[1.75rem] leading-tight font-normal transition-opacity duration-500", i === active ? "opacity-100" : "lg:opacity-40")}>{s.title}</h3>
            <div className={cn("mt-4 text-[1.0625rem] leading-relaxed transition-opacity duration-500", dark ? "text-white/75" : "text-ink-2", i === active ? "opacity-100" : "lg:opacity-40")}>
              {s.text}
            </div>
            {s.extra}
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-[calc(50vh-15rem)] h-[30rem]">
          {steps.map((s, i) => (
            <div
              key={s.title}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 flex items-center justify-center transition-[opacity,transform,clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                i === active ? "opacity-100 [clip-path:inset(0_0_0_0)]" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0 [clip-path:inset(30%_0_0_0)]",
              )}
            >
              {s.media}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Horizontal rail ─────────────────────────
   On large screens the section pins and its cards move sideways as the page
   scrolls. On small screens it is a swipeable row. */
export function HRail({ head, children, tone = "white", className }: { head: React.ReactNode; children: React.ReactNode; tone?: "white" | "navy" | "mist"; className?: string }) {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distRef = useRef(0);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distRef.current);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t || reduce || window.innerWidth < 1024) {
        distRef.current = 0;
        setDist(0);
        return;
      }
      const dd = Math.max(0, t.scrollWidth - t.clientWidth);
      distRef.current = dd;
      setDist(dd);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const pinned = dist > 0;
  const toneCls = tone === "navy" ? "bg-navy text-white" : tone === "mist" ? "bg-mist text-ink [color-scheme:light]" : "bg-white text-ink [color-scheme:light]";
  return (
    <section ref={outer} className={cn("relative", toneCls, className)} style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={cn(pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16" : "py-20 lg:py-28")}>
        <div className="wrap">{head}</div>
        <div className="wrap mt-10 lg:mt-12">
          <motion.div
            ref={track}
            style={pinned ? { x } : undefined}
            {...(pinned ? {} : { tabIndex: 0, role: "group", "aria-label": "Cards, scroll sideways for more" })}
            onFocusCapture={(e) => {
              const t = track.current;
              const card = [...(t?.children ?? [])].find((c) => c.contains(e.target)) as HTMLElement | undefined;
              if (!pinned || !t || !card || !outer.current || !(e.target as HTMLElement).matches(":focus-visible")) return;
              const first = t.children[0] as HTMLElement;
              const to = Math.min(dist, card.offsetLeft - first.offsetLeft);
              window.scrollTo({ top: outer.current.getBoundingClientRect().top + window.scrollY + to, behavior: "instant" });
            }}
            className={cn(
              "flex gap-5 lg:gap-8",
              !pinned && "-mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden",
            )}
          >
            {children}
          </motion.div>
          {pinned && (
            <div aria-hidden className={cn("mt-10 h-0.5 w-full max-w-[20rem]", tone === "navy" ? "bg-white/15" : "bg-ink/10")}>
              <motion.div className="h-full origin-left bg-orange" style={{ scaleX: bar }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Stat band ───────────────────────── */
export function StatBand({ stats, tone = "navy", className }: { stats: { value: string; label: string }[]; tone?: "navy" | "white" | "mist"; className?: string }) {
  const dark = tone === "navy";
  return (
    <dl
      data-reveal="stagger"
      suppressHydrationWarning
      className={cn("grid grid-cols-2 gap-y-10 md:grid-cols-3", stats.length === 4 && "md:grid-cols-4", stats.length === 5 && "lg:grid-cols-5", className)}
    >
      {stats.map((s, i) => (
        <div key={s.label} style={{ ["--i" as string]: i }} className={cn("border-l pr-4 pl-5", dark ? "border-white/20" : "border-ink/20")}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <CountUp value={s.value} className={cn("block font-serif text-[3rem] leading-none font-normal sm:text-[4rem]", dark ? "text-white" : "text-ink")} />
            <span className={cn("mt-3 block max-w-[16rem] text-[0.9375rem] leading-snug", dark ? "text-white/70" : "text-ink-2")}>{s.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ───────────────────────── Full-bleed parallax break ───────────────────────── */
export function ParallaxBreak({
  src,
  alt,
  children,
  position = "50% 50%",
  className,
  height = "min-h-[34rem] md:min-h-[80svh]",
}: {
  src: string;
  alt: string;
  children?: React.ReactNode;
  position?: string;
  className?: string;
  height?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  return (
    <section ref={ref} className={cn("relative isolate flex items-end overflow-clip bg-navy text-white", height, className)}>
      <motion.div className="absolute -inset-y-[16%] inset-x-0 -z-20" style={reduce ? undefined : { y }}>
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/10" />
      {children && <div className="wrap relative w-full py-16 lg:py-24">{children}</div>}
    </section>
  );
}

/* ───────────────────────── Scroll zoom ─────────────────────────
   A picture that starts inset with rounded room around it and grows to the full
   width of the page as it scrolls into the middle of the screen. */
export function ScrollZoom({ children, className, rest }: { children: React.ReactNode; className?: string; rest?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 1.4}% ${v}% ${v * 1.4}%)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={reduce ? undefined : { clipPath: clip }} className="overflow-hidden">
        <motion.div style={reduce ? undefined : { scale }}>{children}</motion.div>
      </motion.div>
      {rest}
    </div>
  );
}

/* ───────────────────────── Offset split ─────────────────────────
   A colour block with the picture pushed over its edge. */
export function OffsetSplit({
  media,
  children,
  flip = false,
  block = "navy",
  className,
}: {
  media: React.ReactNode;
  children: React.ReactNode;
  flip?: boolean;
  block?: "navy" | "orange" | "mist";
  className?: string;
}) {
  const blockCls = block === "navy" ? "bg-navy text-white" : block === "orange" ? "bg-orange-btn text-white" : "bg-mist text-ink";
  return (
    <div className={cn("relative grid lg:grid-cols-12 lg:items-center", className)}>
      <div className={cn("relative z-10 lg:col-span-7 lg:row-start-1", flip ? "lg:col-start-6" : "lg:col-start-1")}>
        <div data-reveal={flip ? "right" : "left"} suppressHydrationWarning style={d(150)}>
          {media}
        </div>
      </div>
      <div
        className={cn(
          "-mt-10 px-6 pt-16 pb-10 sm:px-10 lg:row-start-1 lg:mt-0 lg:py-20",
          flip ? "lg:col-span-6 lg:col-start-1 lg:pr-[26%] lg:pl-12" : "lg:col-span-6 lg:col-start-7 lg:pr-12 lg:pl-[26%]",
          blockCls,
        )}
      >
        <div data-reveal="up" suppressHydrationWarning>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Ticker ───────────────────────── */
export function Ticker({ items, tone = "navy", seconds = 60, className }: { items: string[]; tone?: "navy" | "white" | "orange"; seconds?: number; className?: string }) {
  const toneCls = tone === "navy" ? "bg-navy text-white border-white/10" : tone === "orange" ? "bg-orange-btn text-white border-transparent" : "bg-white text-ink border-rule";
  const row = (dup: boolean) => (
    <ul className={cn("flex shrink-0 items-center", dup && "ticker-dup")} aria-hidden={dup || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 pr-10 font-serif text-[1.375rem] font-normal whitespace-nowrap sm:text-[1.75rem]">
          {t}
          <span aria-hidden className={cn("h-2 w-2 rotate-45", tone === "orange" ? "bg-white" : "bg-orange")} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("ticker border-y py-6 sm:py-8", toneCls, className)} style={{ ["--ticker-s" as string]: `${seconds}s` }}>
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ───────────────────────── Bento ───────────────────────── */
export type BentoItem = { src: string; alt: string; w: number; h: number; title?: string; text?: string; span?: string; fit?: "cover" | "contain"; pos?: string; href?: string };
export function Bento({ items, className, tone = "white" }: { items: BentoItem[]; className?: string; tone?: "white" | "navy" | "mist" }) {
  const dark = tone === "navy";
  return (
    <ul className={cn("grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] lg:grid-cols-6 lg:gap-4", className)}>
      {items.map((it, i) => {
        const inner = (
          <>
            <div className="zoom absolute inset-0">
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn(it.fit === "contain" ? "object-contain p-4" : "object-cover")}
                style={{ objectPosition: it.pos ?? "50% 50%" }}
              />
            </div>
            {it.title && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-5 pt-16 text-white">
                <p className="text-lg font-medium">{it.title}</p>
                {it.text && <p className="mt-1 max-w-[30rem] text-[0.9375rem] leading-snug text-white/80">{it.text}</p>}
              </div>
            )}
          </>
        );
        return (
          <li
            key={it.src + i}
            data-reveal="clip"
            suppressHydrationWarning
            style={d(i * 90)}
            className={cn("lift group relative overflow-hidden", dark ? "bg-navy-2" : "bg-mist", it.span ?? "col-span-1 row-span-1 lg:col-span-2")}
          >
            {it.href ? (
              <Link href={it.href} className="absolute inset-0 block">
                {inner}
              </Link>
            ) : (
              <div className="absolute inset-0">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────────────────── Quote spotlight ───────────────────────── */
export function QuoteSpotlight({ quote, name, org, photo, className }: { quote: string; name: string; org: string; photo: { src: string; alt: string }; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const words = quote.split(" ");
  return (
    <section ref={ref} aria-label={`What ${name} says`} className={cn("relative overflow-clip bg-navy py-24 text-white lg:py-36", className)}>
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <motion.div className="relative mx-auto aspect-[4/5] w-[70%] max-w-[22rem] overflow-hidden lg:col-span-4 lg:w-full" style={reduce ? undefined : { y }}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 26rem, 70vw" className="object-cover object-top" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-orange" />
        </motion.div>
        <figure className="lg:col-span-8 lg:pl-8">
          <span aria-hidden className="block font-serif text-[7rem] leading-[0.6] text-orange">&ldquo;</span>
          <blockquote data-reveal="mask" suppressHydrationWarning className="mt-6 font-serif text-[1.75rem] leading-[1.3] font-normal sm:text-[2.375rem] lg:text-[2.75rem]" aria-label={quote}>
            {words.map((w, i) => (
              <span key={i} aria-hidden>
                <span className="mw">
                  <span style={{ ["--i" as string]: Math.min(i, 30) }}>{w}</span>
                </span>{" "}
              </span>
            ))}
          </blockquote>
          <figcaption data-reveal="up" suppressHydrationWarning style={d(600)} className="mt-10 flex items-center gap-4">
            <span aria-hidden className="h-0.5 w-12 bg-orange" />
            <span>
              <span className="block text-lg font-medium">{name}</span>
              <span className="block text-white/70">{org}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ───────────────────────── Progress timeline ─────────────────────────
   A vertical line that fills as the reader moves down the steps. */
export function ProgressTimeline({ items, tone = "white", className }: { items: { title: string; body: React.ReactNode; aside?: React.ReactNode }[]; tone?: "white" | "navy" | "mist"; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const dark = tone === "navy";
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * items.length - 0.05)));
  return (
    <ol ref={ref} className={cn("relative", className)}>
      <span aria-hidden className={cn("absolute top-2 bottom-2 left-[1.0625rem] w-0.5 sm:left-[1.5625rem]", dark ? "bg-white/15" : "bg-ink/10")} />
      <motion.span aria-hidden className="absolute top-2 bottom-2 left-[1.0625rem] w-0.5 origin-top bg-orange sm:left-[1.5625rem]" style={reduce ? undefined : { scaleY: fill }} />
      {items.map((it, i) => (
        <li key={it.title} className="relative grid gap-6 pb-16 pl-14 last:pb-0 sm:pl-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <span
            aria-hidden
            className={cn(
              "absolute top-0 left-0 flex h-9 w-9 items-center justify-center font-serif text-lg font-bold transition-colors duration-500 sm:h-[3.25rem] sm:w-[3.25rem] sm:text-xl",
              reduce || i <= reached ? "bg-orange text-white" : dark ? "bg-navy-3 text-white/60" : "bg-mist text-ink-3",
            )}
          >
            {i + 1}
          </span>
          <div data-reveal="up" suppressHydrationWarning className={it.aside ? "lg:col-span-5" : "lg:col-span-9"}>
            <h3 className="font-serif text-[1.625rem] leading-tight font-normal sm:text-[1.875rem]">{it.title}</h3>
            <div className={cn("mt-4 text-[1.0625rem] leading-relaxed", dark ? "text-white/75" : "text-ink-2")}>{it.body}</div>
          </div>
          {it.aside && (
            <div data-reveal="clip" suppressHydrationWarning style={d(120)} className="lg:col-span-7">
              <div>{it.aside}</div>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Stacking cards ─────────────────────────
   Cards pin one after another and pile up as the page scrolls. */
export function StackCards({ cards, className }: { cards: { key: string; node: React.ReactNode; tone?: "white" | "navy" | "mist" | "orange" }[]; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {cards.map((c, i) => (
        <div key={c.key} className="lg:sticky" style={{ top: `calc(6rem + ${i * 1.5}rem)` }}>
          <div
            className={cn(
              "mb-6 border p-7 shadow-[0_-12px_40px_-24px_rgb(18_21_28/0.35)] sm:p-10 lg:mb-[18vh] lg:min-h-[26rem] lg:p-14",
              c.tone === "navy" ? "border-white/10 bg-navy text-white" : c.tone === "mist" ? "border-rule bg-mist text-ink" : c.tone === "orange" ? "border-transparent bg-orange-btn text-white" : "border-rule bg-white text-ink",
            )}
          >
            {c.node}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Hover list ─────────────────────────
   Large rows; the picture for the row under the pointer shows beside the list.
   On small screens each row carries its own picture. */
export type HoverRow = { title: string; text: string; href: string; img: { src: string; alt: string; w: number; h: number }; meta?: string; id?: string };
export function HoverList({ rows, tone = "white", className }: { rows: HoverRow[]; tone?: "white" | "navy" | "mist"; className?: string }) {
  const [active, setActive] = useState(0);
  const dark = tone === "navy";
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-14", className)}>
      <ul className={cn("border-t lg:col-span-7", dark ? "border-white/20" : "border-ink/20")}>
        {rows.map((r, i) => (
          <li key={r.href + r.title} id={r.id} className={cn("scroll-mt-28 border-b", dark ? "border-white/15" : "border-rule")}>
            <Link
              href={r.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-7 outline-none sm:grid-cols-[4rem_1fr_auto] lg:py-8"
            >
              <span className={cn("font-serif text-lg font-bold transition-colors duration-300", i === active ? "text-orange" : dark ? "text-white/40" : "text-ink-3")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-serif text-[1.5rem] leading-tight font-normal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:text-[2rem]">
                  <span className="ulink-in">{r.title}</span>
                </span>
                <span className={cn("mt-3 block max-w-[36rem] text-[1rem] leading-relaxed", dark ? "text-white/70" : "text-ink-2")}>{r.text}</span>
                {r.meta && <span className={cn("mt-3 block text-[0.9375rem] font-medium", dark ? "text-white/85" : "text-ink")}>{r.meta}</span>}
                <span className="mt-5 block overflow-hidden lg:hidden">
                  <Image src={r.img.src} alt={r.img.alt} width={r.img.w} height={r.img.h} sizes="100vw" className="h-auto w-full" />
                </span>
              </span>
              <span aria-hidden className="nudge self-center text-2xl text-orange">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/3]">
          {rows.map((r, i) => (
            <div
              key={r.img.src + i}
              className={cn(
                "absolute inset-0 overflow-hidden transition-[opacity,transform,clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                i === active ? "scale-100 opacity-100 [clip-path:inset(0)]" : "scale-[1.04] opacity-0 [clip-path:inset(0_0_100%_0)]",
              )}
            >
              <Image src={r.img.src} alt={r.img.alt} fill sizes="40vw" className="object-cover object-left-top" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Expanding panels ─────────────────────────
   A row of tall photo panels; the one under the pointer widens and shows its text. */
export type Panel = { title: string; text: string; href: string; img: { src: string; alt: string }; links?: { label: string; href: string }[] };
export function ExpandPanels({ panels, className }: { panels: Panel[]; className?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className={cn("flex flex-col gap-2 lg:h-[34rem] lg:flex-row", className)}>
      {panels.map((p, i) => {
        const on = i === open;
        return (
          <li
            key={p.title}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            className={cn(
              "group relative isolate min-h-[20rem] overflow-hidden bg-navy text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-0 lg:min-w-0",
              on ? "lg:flex-[3.2]" : "lg:flex-1",
            )}
          >
            <Image src={p.img.src} alt={p.img.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={cn("-z-20 object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]", on ? "scale-100" : "scale-110")} />
            <span aria-hidden className={cn("absolute inset-0 -z-10 transition-colors duration-700", on ? "bg-gradient-to-t from-navy via-navy/55 to-navy/10" : "bg-navy/70")} />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className={cn("font-serif leading-tight font-normal break-words transition-[font-size] duration-500", on ? "text-[1.5rem] sm:text-[1.75rem]" : "text-[1.5rem] sm:text-[1.75rem] lg:text-[1.125rem]")}>
                <Link href={p.href} className="outline-none after:absolute after:inset-0 focus-visible:underline">
                  {p.title}
                </Link>
              </h3>
              <div className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0")}>
                <div className="overflow-hidden">
                  <p className="mt-3 max-w-[30rem] leading-relaxed text-white/80">{p.text}</p>
                  {p.links && (
                    <p className="relative z-10 mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] font-medium">
                      {p.links.map((l) => (
                        <Link key={l.href} href={l.href} className="ulink-in">
                          {l.label}
                        </Link>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────────────────── Statement ───────────────────────── */
export function Statement({ text, className, tone = "white" }: { text: string; className?: string; tone?: "white" | "navy" }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  const base = tone === "navy" ? "text-white" : "text-ink";
  if (reduce) return <p className={cn("font-serif font-normal", base, className)}>{text}</p>;
  return (
    <p ref={ref} className={cn("font-serif font-normal", base, className)} aria-label={text}>
      {words.map((w, i) => (
        <StatementWord key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2) / words.length)]}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </StatementWord>
      ))}
    </p>
  );
}
function StatementWord({ children, progress, range }: { children: React.ReactNode; progress: ReturnType<typeof useScroll>["scrollYProgress"]; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/* ───────────────────────── Fan ─────────────────────────
   Screens that start stacked and spread apart as the section scrolls up. */
export function Fan({ items, className }: { items: { node: React.ReactNode; to: { x: string; y: string; r: number }; cls: string }[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.6"] });
  return (
    <div ref={ref} className={cn("relative", className)}>
      {items.map((it, i) => (
        <FanItem key={i} progress={scrollYProgress} to={it.to} cls={it.cls} reduce={!!reduce}>
          {it.node}
        </FanItem>
      ))}
    </div>
  );
}
function FanItem({ children, progress, to, cls, reduce }: { children: React.ReactNode; progress: ReturnType<typeof useScroll>["scrollYProgress"]; to: { x: string; y: string; r: number }; cls: string; reduce: boolean }) {
  const x = useTransform(progress, [0, 1], [to.x, "0%"]);
  const y = useTransform(progress, [0, 1], [to.y, "0%"]);
  const rotate = useTransform(progress, [0, 1], [to.r, 0]);
  return (
    <motion.div className={cls} style={reduce ? undefined : { x, y, rotate }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Hero photo drift ─────────────────────────
   The hero photo moves down slower than the page as it scrolls away. */
export function HeroDrift({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 220]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Need picker ─────────────────────────
   Pick the sentence closest to the job; the matching service slides in beside it. */
export function NeedPicker({
  needs,
  targets,
}: {
  needs: { need: string; target: number }[];
  targets: { name: string; text: string; href: string; img: { src: string; alt: string; w: number; h: number } }[];
}) {
  const [sel, setSel] = useState(0);
  const t = targets[needs[sel].target];
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="flex flex-wrap gap-2.5 lg:col-span-6 lg:content-start">
        {needs.map((n, i) => (
          <li key={n.need}>
            <button
              type="button"
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              className={cn(
                "min-h-11 cursor-pointer border px-4 py-2.5 text-left text-[0.9375rem] leading-snug transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-0.5",
                i === sel ? "border-navy bg-navy text-white" : "border-ink/20 bg-white text-ink hover:border-ink/50",
              )}
            >
              {n.need}
            </button>
          </li>
        ))}
      </ul>
      <div className="lg:col-span-6" aria-live="polite">
        <div key={t.href} className="animate-[pick-in_600ms_cubic-bezier(0.22,1,0.36,1)] border border-rule bg-white">
          <div className="overflow-hidden">
            <Image src={t.img.src} alt={t.img.alt} width={t.img.w} height={t.img.h} sizes="(min-width: 1024px) 40vw, 100vw" className="block h-auto w-full animate-[pick-zoom_1200ms_cubic-bezier(0.22,1,0.36,1)]" />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-sm font-medium text-orange-btn">Start with</p>
            <p className="mt-1 font-serif text-[1.625rem] leading-tight font-normal">{t.name}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{t.text}</p>
            <Link href={t.href} className="group mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-ink">
              <span className="ulink">Read about this service</span>
              <span aria-hidden className="nudge text-orange">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Screen tabs ─────────────────────────
   A vertical list of features; the screen beside it swaps with a wipe. */
export function ScreenTabs({ items }: { items: { title: string; text: string; img: { src: string; alt: string; w: number; h: number } }[] }) {
  const [sel, setSel] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div role="tablist" aria-orientation="vertical" aria-label="Screens" className="flex flex-col border-l border-ink/15 lg:col-span-4">
        {items.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === sel}
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
            className="relative cursor-pointer py-4 pl-6 text-left outline-none focus-visible:outline-2 focus-visible:outline-orange"
          >
            <span aria-hidden className={cn("absolute top-0 -left-px h-full w-[3px] origin-top bg-orange transition-transform duration-500", i === sel ? "scale-y-100" : "scale-y-0")} />
            <span className={cn("block font-serif text-[1.375rem] font-bold transition-colors duration-300", i === sel ? "text-ink" : "text-ink-3")}>{it.title}</span>
            <span
              className={cn(
                "grid text-[0.9375rem] leading-relaxed text-ink-2 transition-[grid-template-rows,opacity] duration-500",
                i === sel ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <span className="overflow-hidden">
                <span className="block pt-2">{it.text}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="relative lg:col-span-8">
        <div key={sel} className="animate-[pick-in_600ms_cubic-bezier(0.22,1,0.36,1)] overflow-hidden border border-rule bg-white shadow-frame">
          <Image
            src={items[sel].img.src}
            alt={items[sel].img.alt}
            width={items[sel].img.w}
            height={items[sel].img.h}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="block h-auto w-full animate-[pick-zoom_1200ms_cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>
      </div>
    </div>
  );
}
