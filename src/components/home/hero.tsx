"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
/** One slow zoom and drift across the photo; it runs back and forth while the page is open. */
const ZOOM_MS = 18000;

const image = {
  src: "/media/hero/turnflow.webp",
  alt: "A signalised intersection with crosswalks, trees and a curving multi-lane road, seen from directly above",
  position: "50% 50%",
};

export default function Hero() {
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // As the page scrolls away, the photo drifts down slower than the page and the copy lifts and fades.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate -mt-[4.5rem] flex min-h-[37.5rem] overflow-clip bg-deep md:min-h-[max(37.5rem,80svh)]"
    >
      {/* The photo zooms in and drifts very slowly */}
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: photoY }}>
        <div className={cn("absolute inset-0 hero-kb", hidden && "hero-kb-paused")}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            draggable={false}
            className="object-cover select-none"
            style={{ objectPosition: image.position }}
          />
        </div>
      </motion.div>

      {/* Even shade for legible white text */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[4] bg-black/55" />

      {/* Copy */}
      <motion.div
        className="relative z-10 flex w-full flex-col justify-end"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <div className="wrap pt-[7.5rem] pb-12 sm:pb-16">
          <motion.div
            className="max-w-[52rem]"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15, ease: EASE } }}
          >
            <p className="text-[0.9375rem] font-medium text-white/75">Transportation engineering, powered by data</p>
            <h1
              id="hero-title"
              className="mt-6 font-serif text-[2.25rem] leading-[1.12] font-bold tracking-[-0.01em] text-white sm:text-[3.5rem] lg:text-[4.25rem]"
            >
              Building Tomorrow’s Intelligent Infrastructure
            </h1>
            <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
              We combine artificial intelligence, data and engineering to help communities plan, build and manage
              infrastructure that is safer, more efficient and ready for the future.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center bg-white px-5 text-[0.9375rem] font-semibold text-[#12151c] transition-colors duration-200 hover:bg-[#f1f2f4] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                Talk to us
              </Link>
              <Link href="/products" className="text-link text-white">
                Explore products
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .hero-kb { animation: hero-kb ${ZOOM_MS}ms ease-in-out infinite alternate both; will-change: transform; }
          .hero-kb-paused { animation-play-state: paused; }
        }
        @keyframes hero-kb {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.08) translate(-1.5%, -1%); }
        }
      `}</style>
    </section>
  );
}
