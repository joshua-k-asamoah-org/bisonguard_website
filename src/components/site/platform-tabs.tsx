"use client";

import { DeskAndPhone, Desktop, Phone, real } from "@/components/site/devices";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { platforms } from "@/content/catalog";
import { cn } from "@/lib/utils";
import { BrowserFrame, Ticks } from "@/components/site/ui";

/** The four platforms behind plain text tabs, each with a real screenshot. */
export function PlatformTabs() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = platforms[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = platforms.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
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
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative shrink-0 cursor-pointer border-b-2 pt-2 pb-4 text-left text-[1.0625rem] font-semibold transition-colors outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange",
              i === active ? "border-orange text-ink" : "border-transparent text-ink-3 hover:text-ink",
            )}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="pt-10 lg:pt-14">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.slug}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.35 } }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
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
                <Link href={p.href} className="group inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-orange decoration-2 underline-offset-[0.45em]">
                  More about {p.name}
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
