"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const TAB_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;
const LINES = ["Road and traffic data", "for public agencies."];

/**
 * What fills the screen for each service tab. Every frame is our own product
 * output, cropped to the part that proves the point:
 *   1. AdAMS sign detection on a Fargo survey drive
 *   2. Turnflow tracking a turning-movement count (recorded video)
 *   3. AdAMS IRI and asset layers for Fargo
 *   4. TMC classifying a truck on a MoDOT camera
 */
type Media = {
  kind: "image" | "video";
  src: string;
  poster?: string;
  position: string;
  mobile: string;
};
const MEDIA: Record<string, Media> = {
  "roadway-data": {
    kind: "image",
    src: "/media/products/adams/hero-stop.webp",
    position: "72% 28%",
    mobile: "76% 30%",
  },
  "traffic-data": {
    kind: "video",
    src: "/media/hero/turnflow-cam9.mp4",
    poster: "/media/hero/turnflow-cam9-poster.webp",
    position: "60% 45%",
    mobile: "66% 50%",
  },
  "transportation-intelligence": {
    kind: "image",
    src: "/media/hero/adams-iri-fargo.webp",
    position: "62% 40%",
    mobile: "62% 40%",
  },
  "traffic-management": {
    kind: "image",
    src: "/media/hero/tmc-detection.webp",
    position: "55% 45%",
    mobile: "52% 45%",
  },
};

/**
 * Home hero. One screen: the active service's real output fills the stage
 * behind the headline, and the light panel at its foot steps through the four
 * service lines. The tabs drive the picture, so each service is shown doing
 * its job. One control stops the video, the slow push-in and the rotation.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false); // pointer over or focus inside the panel
  const [paused, setPaused] = useState(false); // the visitor pressed pause
  const [tick, setTick] = useState(0);

  const go = useCallback((i: number) => {
    setIndex(((i % services.length) + services.length) % services.length);
    setTick((t) => t + 1);
  }, []);

  const still = !!reduce || paused;
  const running = !still && !hold;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(index + 1), TAB_MS);
    return () => clearTimeout(t);
  }, [index, running, go, tick]);

  const s = services[index];
  const m = MEDIA[s.slug];

  // The video plays only while its tab is showing and motion is allowed
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (m.kind === "video" && !still) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [m.kind, still, tick]);

  const onTabKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: services.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next =
      ((keys[e.key] % services.length) + services.length) % services.length;
    go(next);
    document.getElementById(`hero-tab-${services[next].slug}`)?.focus();
  };

  return (
    <section
      data-hero-dark
      aria-labelledby="hero-title"
      className="hero-v3 theme-dark relative isolate -mt-[4.5rem] flex h-[100svh] min-h-[34rem] flex-col bg-deep"
      data-still={still || undefined}
    >
      {/* Stage: the active service's own output, full bleed */}
      <div className="relative min-h-0 flex-1 overflow-clip">
        <div aria-hidden className="absolute inset-0">
          {services.map((x, i) => {
            const media = MEDIA[x.slug];
            const active = i === index;
            return (
              <div
                key={x.slug}
                className="hero-v3-layer absolute inset-0"
                data-active={active || undefined}
                style={
                  {
                    "--pos": media.position,
                    "--pos-sm": media.mobile,
                  } as React.CSSProperties
                }
              >
                {media.kind === "video" ? (
                  <video
                    ref={videoRef}
                    className="hero-v3-media"
                    src={media.src}
                    poster={media.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    tabIndex={-1}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={active ? `${x.slug}-${tick}` : x.slug}
                    className="hero-v3-media hero-v3-push"
                    src={media.src}
                    alt=""
                    fetchPriority={i === 0 ? "high" : "low"}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                )}
              </div>
            );
          })}

          {/* Legibility: shade only where the words sit, lower left; the upper right keeps the detections readable */}
          <div className="hero-v3-shade pointer-events-none absolute inset-0" />
        </div>

        {/* Words, over the stage */}
        <div className="relative z-10 flex h-full flex-col justify-end">
          <div className="wrap pb-8 sm:pb-12 lg:pb-14">
            <h1
              id="hero-title"
              className="font-display text-[2.125rem] min-[400px]:text-[2.375rem] leading-[1.02] font-semibold tracking-[-0.04em] [overflow-wrap:break-word] text-fg sm:max-w-none sm:text-[3.75rem] lg:text-[4.75rem] xl:text-[5.25rem]"
            >
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-clip pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.3 + i * 0.12,
                      ease: EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              className="mt-5 flex flex-col gap-6 lg:mt-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            >
              <p className="max-w-[34rem] text-[1.0625rem] leading-relaxed text-fg sm:text-lg">
                Field data, AI processing and engineer review, from Fargo, North Dakota.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                <Link href="/contact" className="btn btn-primary">
                  Request a proposal
                </Link>
                <Link href="/contact" className="text-link text-fg">
                  Schedule a platform demo
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Service panel: the tabs choose what the stage shows */}
      <div
        className="theme-light relative z-20 border-b border-line bg-bg"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(e) =>
          !e.currentTarget.contains(e.relatedTarget as Node) && setHold(false)
        }
      >
        <div className="wrap">
          <div className="flex items-stretch">
            <div
              role="tablist"
              aria-label="Our services"
              className="grid min-w-0 flex-1 grid-cols-4"
              onKeyDown={onTabKey}
            >
              {services.map((x, i) => {
                const active = i === index;
                return (
                  <button
                    key={x.slug}
                    type="button"
                    role="tab"
                    id={`hero-tab-${x.slug}`}
                    aria-selected={active}
                    aria-controls="hero-service-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => go(i)}
                    className={cn(
                      "group relative flex min-h-14 min-w-0 cursor-pointer items-center gap-3 border-l border-line pr-2 pl-3 text-left first:border-l-0 first:pl-0 sm:pl-5 lg:min-h-16",
                      active ? "text-fg" : "text-fg-3 hover:text-fg",
                    )}
                  >
                    {/* Progress: a line across the top of the tab, filled by transform only */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[2px] bg-line"
                    >
                      {active && (
                        <span
                          key={`${index}-${tick}`}
                          className="hero-v3-progress absolute inset-0 origin-left bg-primary"
                          data-run={running || undefined}
                          style={{ animationDuration: `${TAB_MS}ms` }}
                        />
                      )}
                    </span>
                    <span className="font-display text-[0.9375rem] font-semibold tabular-nums">
                      {i + 1}
                    </span>
                    <span className="hidden truncate text-[0.875rem] font-medium lg:block">
                      {x.short}
                    </span>
                    <span className="sr-only lg:hidden">{x.short}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={
                paused
                  ? "Play video and service rotation"
                  : "Pause video and service rotation"
              }
              className="grid w-11 shrink-0 cursor-pointer place-items-center border-l border-line text-fg-3 transition-colors duration-200 hover:text-fg sm:w-14"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                {paused ? (
                  <path d="M5 3v10l8-5z" fill="currentColor" />
                ) : (
                  <>
                    <rect
                      x="4"
                      y="3"
                      width="2.5"
                      height="10"
                      fill="currentColor"
                    />
                    <rect
                      x="9.5"
                      y="3"
                      width="2.5"
                      height="10"
                      fill="currentColor"
                    />
                  </>
                )}
              </svg>
            </button>
          </div>

          <div
            id="hero-service-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${s.slug}`}
            className="border-t border-line py-4 lg:py-5"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.slug}
                initial={reduce ? false : { opacity: 0, x: 14 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.5, ease: EASE },
                }}
                exit={
                  reduce
                    ? undefined
                    : { opacity: 0, x: -10, transition: { duration: 0.2 } }
                }
                className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-10"
              >
                <p className="min-w-0 text-[0.9375rem] leading-snug text-fg-2 sm:text-base">
                  <span className="font-semibold text-fg">{s.title}.</span>{" "}
                  {s.summary}
                </p>
                <Link
                  href={`#service-${s.slug}`}
                  className="text-link shrink-0 text-fg"
                >
                  Explore this service
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
