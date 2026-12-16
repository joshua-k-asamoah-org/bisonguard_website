"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
/** One slow zoom and drift across the photo; it runs back and forth while the page is open. */
const ZOOM_MS = 18000;

const image = {
  src: "/media/hero/turnflow.webp",
  alt: "A signalised intersection with crosswalks, trees and a curving multi-lane road, seen from directly above",
  position: "50% 50%",
  /** Natural size, so overlays can be placed in the photo's own pixels */
  width: 1920,
  height: 1279,
};

/** One vehicle in the photo (the blue car heading west on the right-hand road), in image pixels. */
const tracked = { x: 1465, y: 561, w: 50, h: 38 };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function Hero() {
  const reduce = useReduceMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // As the page scrolls away, the photo drifts down slower than the page and the copy lifts and fades.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate -mt-20 flex min-h-[37.5rem] overflow-clip bg-deep md:min-h-[max(37.5rem,80svh)]"
    >
      {/* The photo zooms in and drifts very slowly */}
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: photoY }}
      >
        <div
          className={cn(
            "absolute inset-0 hero-kb [container-type:size]",
            hidden && "hero-kb-paused",
          )}
        >
          {/* Sized like object-cover, so the outline below stays on the same car at every viewport and zoom */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: `max(100cqw, calc(100cqh * ${image.width / image.height}))`,
              aspectRatio: `${image.width} / ${image.height}`,
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
              draggable={false}
              className="object-cover select-none"
            />
            <span
              aria-hidden
              className="hero-track absolute hidden rounded-[2px] border border-white/35 opacity-0 md:block"
              style={{
                left: pct(tracked.x, image.width),
                top: pct(tracked.y, image.height),
                width: pct(tracked.w, image.width),
                height: pct(tracked.h, image.height),
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Shade: navy under the copy, fading out toward the right; a soft fade at the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[4] hidden md:block"
        style={{
          background: [
            "linear-gradient(to top, rgb(18 21 28 / 0.55) 0%, rgb(18 21 28 / 0) 35%)",
            "linear-gradient(to right, rgb(18 21 28 / 0.8) 0%, rgb(18 21 28 / 0.72) 34%, rgb(18 21 28 / 0.15) 67%, rgb(18 21 28 / 0.1) 100%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[4] bg-[#12151c]/70 md:hidden"
      />

      {/* Copy */}
      <motion.div
        className="relative z-10 flex w-full flex-col justify-end"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <div className="wrap pt-[7.5rem] pb-12 sm:pb-16">
          {/* Reduced motion is only known after hydration; MotionConfig keeps this entrance to a fade for those visitors */}
          <MotionConfig reducedMotion="user">
            <motion.div
              className="max-w-[52rem]"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.15, ease: EASE },
              }}
            >
              <p className="text-[0.9375rem] font-medium text-white/75">
                Transportation engineering, powered by data
              </p>
              <h1
                id="hero-title"
                className="mt-6 font-serif text-[2.25rem] leading-[1.12] font-bold tracking-[-0.01em] text-white sm:text-[3.5rem] lg:text-[4.25rem]"
              >
                Building Tomorrow’s Intelligent Infrastructure
              </h1>
              <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-relaxed text-white/90 sm:text-lg">
                AI, data and engineering that help communities plan, build and
                manage safer, more efficient infrastructure.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center bg-white px-5 text-[0.9375rem] font-semibold text-[#12151c] transition-colors duration-200 hover:bg-[#f1f2f4] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  Talk to us
                </Link>
                <Link href="/platforms" className="text-link text-white">
                  See our platforms
                </Link>
              </div>
            </motion.div>
          </MotionConfig>
        </div>
      </motion.div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .hero-kb { animation: hero-kb ${ZOOM_MS}ms ease-in-out infinite alternate both; will-change: transform; }
          .hero-kb-paused, .hero-kb-paused .hero-track { animation-play-state: paused; }
          .hero-track { animation: hero-track 8s ease-in-out infinite; }
        }
        @keyframes hero-track {
          0%, 20% { opacity: 0; }
          35%, 70% { opacity: 1; }
          85%, 100% { opacity: 0; }
        }
        @keyframes hero-kb {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.08) translate(-1.5%, -1%); }
        }
      `}</style>
    </section>
  );
}
