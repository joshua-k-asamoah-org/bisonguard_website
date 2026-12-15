"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const TAB_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;
const LINES = ["Road and traffic data", "for transportation agencies."];

/**
 * Home hero. Exactly one screen: a survey drive through Fargo plays full-bleed
 * behind the headline, and a light panel at the foot steps through the four
 * service lines. One control stops both the video and the tab rotation.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false); // pointer over or focus inside the panel
  const [paused, setPaused] = useState(false); // the visitor pressed pause
  const [tick, setTick] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const go = useCallback((i: number) => {
    setIndex(((i % services.length) + services.length) % services.length);
    setTick((t) => t + 1);
  }, []);

  const running = !reduce && !hold && !paused;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(index + 1), TAB_MS);
    return () => clearTimeout(t);
  }, [index, running, go, tick]);

  useEffect(() => {
    if (reduce) {
      videoRef.current?.pause();
      setPaused(true);
    }
  }, [reduce]);

  const toggleMotion = () => {
    const v = videoRef.current;
    if (paused) {
      v?.play();
      setPaused(false);
    } else {
      v?.pause();
      setPaused(true);
    }
  };

  const onTabKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: services.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = ((keys[e.key] % services.length) + services.length) % services.length;
    go(next);
    document.getElementById(`hero-tab-${services[next].slug}`)?.focus();
  };

  const s = services[index];

  return (
    <section
      ref={ref}
      data-hero-dark
      aria-labelledby="hero-title"
      className="theme-dark relative isolate -mt-[4.5rem] flex h-[100svh] min-h-[40rem] flex-col bg-deep lg:min-h-[40rem]"
    >
      {/* Video stage */}
      <div className="relative min-h-0 flex-1 overflow-clip">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y: videoY }}>
          <motion.video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/media/video/fargo-drive.mp4"
            poster="/media/video/fargo-drive-poster.jpg"
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 2.6, ease: EASE } }}
          />
        </motion.div>

        {/* Legibility: an even shade, then a fall-off toward the words in the lower left */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#12151b]/30" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(13_16_21/0.8)_0%,rgb(13_16_21/0.4)_50%,transparent_80%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(0deg,rgb(13_16_21/0.85),transparent)]" />

        <div className="relative z-10 flex h-full flex-col justify-end">
          <div className="wrap pb-10 sm:pb-14 lg:pb-16">
            <h1
              id="hero-title"
              className="font-display text-[2.375rem] leading-[1.02] font-semibold tracking-[-0.04em] text-white sm:text-[3.75rem] lg:text-[4.5rem] xl:text-[5rem]"
            >
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              className="mt-6 flex flex-col gap-8 lg:mt-8 lg:flex-row lg:items-end lg:justify-between"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            >
              <p className="max-w-[38rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
                Field data collection, AI analysis and engineering consulting for state DOTs, cities, counties and MPOs. Based in Fargo, North
                Dakota, and spun out of the SMART Lab at North Dakota State University.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/contact" className="btn btn-primary">
                  Request a proposal
                </Link>
                <Link href="#services" className="text-link text-white">
                  View our services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Service panel */}
      <div
        className="theme-light relative z-20 border-b border-line bg-surface"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHold(false)}
      >
        <div className="wrap grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-4 py-5 lg:grid-cols-12 lg:gap-12 lg:py-7">
          <div className="flex items-center gap-3 lg:col-span-4">
            <div role="tablist" aria-label="Our services" className="flex items-center gap-2 sm:gap-3" onKeyDown={onTabKey}>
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
                    aria-label={x.short}
                    tabIndex={active ? 0 : -1}
                    onClick={() => go(i)}
                    className={cn(
                      "relative grid h-11 w-11 cursor-pointer place-items-center rounded-full font-display text-[0.9375rem] font-semibold transition-colors duration-300 sm:h-12 sm:w-12",
                      active ? "text-fg" : "text-fg-3 hover:text-fg",
                    )}
                  >
                    <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
                      <circle cx="24" cy="24" r="22.5" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
                      {active && (
                        <circle
                          key={`${index}-${tick}-${running}`}
                          cx="24"
                          cy="24"
                          r="22.5"
                          fill="none"
                          stroke="var(--color-primary)"
                          strokeWidth="1.5"
                          pathLength={1}
                          strokeDasharray="1"
                          style={{
                            strokeDashoffset: running ? 1 : 0,
                            animation: running ? `hero-ring ${TAB_MS}ms linear forwards` : undefined,
                          }}
                        />
                      )}
                    </svg>
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={paused}
              aria-label={paused ? "Play video and service rotation" : "Pause video and service rotation"}
              className="ml-1 grid h-11 w-11 cursor-pointer place-items-center text-fg-3 transition-colors duration-200 hover:text-fg sm:ml-3"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                {paused ? (
                  <path d="M5 3v10l8-5z" fill="currentColor" />
                ) : (
                  <>
                    <rect x="4" y="3" width="2.5" height="10" fill="currentColor" />
                    <rect x="9.5" y="3" width="2.5" height="10" fill="currentColor" />
                  </>
                )}
              </svg>
            </button>
          </div>

          <div
            id="hero-service-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${s.slug}`}
            className="col-span-2 lg:col-span-8 lg:border-l lg:border-line lg:pl-12"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.slug}
                initial={reduce ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } }}
                exit={reduce ? undefined : { opacity: 0, x: -12, transition: { duration: 0.25 } }}
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-medium text-primary">{s.title}</p>
                  <p className="mt-1.5 font-display text-[1.0625rem] leading-snug font-semibold tracking-[-0.02em] text-fg sm:text-[1.375rem]">
                    {s.summary}
                  </p>
                </div>
                <Link href={`#service-${s.slug}`} className="text-link shrink-0 text-fg">
                  Explore this service
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`@keyframes hero-ring { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }`}</style>
    </section>
  );
}
