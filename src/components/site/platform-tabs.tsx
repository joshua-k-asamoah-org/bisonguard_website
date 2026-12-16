"use client";

import { DeskAndPhone, Desktop, Phone, real } from "@/components/site/devices";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { useId, useRef, useState } from "react";
import { platforms } from "@/content/catalog";
import { cn } from "@/lib/utils";
import { BrowserFrame, Ticks } from "@/components/site/ui";

/** The four platforms behind plain text tabs, each with a real screenshot. */
export function PlatformTabs() {
  const [active, setActive] = useState(0);
  const reduce = useReduceMotion();
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = platforms[active];
  const [dir, setDir] = useState(1);
  const pick = (i: number) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = platforms.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Platforms" className="flex gap-6 overflow-x-auto overflow-y-hidden border-b border-rule [scrollbar-width:none] sm:gap-10 [&::-webkit-scrollbar]:hidden">
        {platforms.map((t, i) => (
          <button
            key={t.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative shrink-0 cursor-pointer pt-2 pb-4 text-left font-serif text-[1.25rem] font-bold transition-colors duration-300 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange sm:text-[1.5rem]",
              i === active ? "text-ink" : "text-ink-3 hover:text-ink",
            )}
          >
            {t.name}
            {i === active && (
              <motion.span
                layoutId={`${uid}-bar`}
                aria-hidden
                className="absolute inset-x-0 -bottom-px h-[3px] bg-orange"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
              />
            )}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="pt-10 lg:pt-14">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={p.slug}
            custom={dir}
            initial={reduce ? false : { opacity: 0, x: 48 * dir }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
            exit={reduce ? undefined : { opacity: 0, x: -32 * dir, transition: { duration: 0.22 } }}
            className="grid gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="lg:col-span-4 lg:pt-4">
              <h3 className="text-[1.5rem] font-semibold tracking-[-0.01em] text-ink">
                {p.name}
                {p.fullName && <span className="mt-1 block text-base font-normal text-ink-3">{p.fullName}</span>}
              </h3>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">{p.summary}</p>
              <Ticks items={p.capabilities} className="mt-7" />
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href={p.href} className="group inline-flex min-h-11 items-center gap-2 font-semibold text-ink">
                  <span className="ulink">More about {p.name}</span>
                  <span aria-hidden className="nudge text-orange">
                    →
                  </span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              {p.slug === "adams" ? (
                <DeskAndPhone shot={real.assetsMap} phoneAt="left" />
              ) : p.slug === "turnflow" ? (
                <div className="bg-navy p-5 sm:p-8">
                  <Desktop shot={real.turnflow} sizes="(min-width: 1024px) 58vw, 100vw" />
                </div>
              ) : p.image.frame === "phone" ? (
                <div className="flex items-center justify-center bg-mist py-10">
                  <Phone className="w-[15rem] sm:w-[17rem]" />
                </div>
              ) : (
                <BrowserFrame {...p.image} sizes="(min-width: 1024px) 58vw, 100vw" />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
