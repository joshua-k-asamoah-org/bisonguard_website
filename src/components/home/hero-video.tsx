"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const TAB_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Home opening: a survey drive through Fargo plays full-bleed behind the
 * headline; a light panel underneath steps through the four service lines.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [tick, setTick] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-30%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const go = useCallback((i: number) => {
    setIndex(((i % services.length) + services.length) % services.length);
    setTick((t) => t + 1);
  }, []);

  const running = !reduce && !hover;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(index + 1), TAB_MS);
    return () => clearTimeout(t);
  }, [index, running, go, tick]);

  useEffect(() => {
    if (reduce) {
      videoRef.current?.pause();
      setVideoPaused(true);
    }
  }, [reduce]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setVideoPaused(false);
    } else {
      v.pause();
      setVideoPaused(true);
    }
  };

  const s = services[index];

  return (
    <section ref={ref} data-hero-dark aria-label="Introduction" className="theme-dark relative isolate -mt-[4.5rem] bg-deep">
      {/* Video stage */}
      <div className="relative h-[84svh] min-h-[36rem] overflow-clip lg:h-[calc(100svh-7.5rem)] lg:min-h-[44rem] lg:max-h-[60rem]">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y: videoY, scale: videoScale }}>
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
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 2.6, ease: EASE } }}
          />
        </motion.div>

        {/* Legibility: an even shade plus a fall-off toward the headline */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#12151b]/35" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(13_16_21/0.85)_0%,rgb(13_16_21/0.45)_45%,transparent_75%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(13_16_21/0.75),transparent)]" />

        <motion.div className="relative z-10 flex h-full flex-col justify-end" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
          <div className="wrap pb-12 sm:pb-16 lg:pb-20">
            <motion.p
              className="eyebrow"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            >
              Transportation infrastructure intelligence
            </motion.p>
            <h1 className="mt-6 font-display text-[2.625rem] leading-[1.0] font-semibold tracking-[-0.04em] text-white sm:text-[4rem] lg:text-[5.25rem] xl:text-[5.75rem]">
              {["Know the condition of", "every road you manage."].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.1, delay: 0.45 + i * 0.12, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              className="mt-7 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            >
              Automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities. We turn field
              data into maintenance and operations decisions you can defend.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: EASE }}
            >
              <Link href="/contact" className="btn btn-primary">
                Request a proposal
              </Link>
              <Link href="#services" className="text-link text-white">
                View our services
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* What the footage is, and a way to stop it */}
        <div className="absolute right-0 bottom-0 z-10 hidden sm:block">
          <div className="wrap flex items-center gap-4 pb-6">
            <p className="flex items-center gap-2 text-[0.8125rem] text-white/75">
              <span className="anim-pulse h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              Survey drive, Fargo, North Dakota
            </p>
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPaused ? "Play background video" : "Pause background video"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/30 text-white transition-[background-color,border-color] duration-200 hover:border-white/70 hover:bg-white/10"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                {videoPaused ? (
                  <path d="M5 3v10l8-5z" fill="currentColor" />
                ) : (
                  <>
                    <rect x="4" y="3" width="2.5" height="10" rx="0.5" fill="currentColor" />
                    <rect x="9.5" y="3" width="2.5" height="10" rx="0.5" fill="currentColor" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Service panel */}
      <div
        className="theme-light relative z-20 border-b border-line bg-surface"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div className="wrap grid gap-8 py-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-10">
          <div className="lg:col-span-4">
            <p className="mb-4 text-[0.8125rem] text-fg-3">Our services</p>
            <div role="tablist" aria-label="Our services" className="flex items-center gap-3">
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
                    onClick={() => go(i)}
                    className={cn(
                      "relative grid h-12 w-12 cursor-pointer place-items-center rounded-full font-display text-[0.9375rem] font-semibold transition-colors duration-300",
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
          </div>

          <div id="hero-service-panel" role="tabpanel" aria-labelledby={`hero-tab-${s.slug}`} className="min-h-[9.5rem] lg:col-span-8 lg:border-l lg:border-line lg:pl-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.slug}
                initial={reduce ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } }}
                exit={reduce ? undefined : { opacity: 0, x: -12, transition: { duration: 0.25 } }}
                className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end"
              >
                <div>
                  <p className="text-[0.8125rem] font-medium text-primary">{s.short}</p>
                  <h2 className="mt-2 font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.025em] text-fg sm:text-[1.875rem]">{s.summary}</h2>
                </div>
                <Link href={`#service-${s.slug}`} className="btn btn-outline shrink-0">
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
