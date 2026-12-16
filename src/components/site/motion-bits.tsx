"use client";

/**
 * Small, restrained scroll motion for the site: content rises 20px and fades in
 * once, images settle from a slight scale, lists come in one item after another.
 * Everything is static when the visitor prefers reduced motion.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A section's inner wrapper: fades and rises once as it enters. */
export function RiseIn({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** An image container that settles from 1.04 to 1 as it enters. */
export function ScaleIn({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** A list whose items come in one after another. */
export function StaggerList({ children, className }: { children: React.ReactNode[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ shown: { transition: { staggerChildren: 0.07 } } }}
    >
      {children.map((c, i) => (
        <motion.li
          key={i}
          className="relative"
          variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
        >
          {c}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/** Questions and answers. One open at a time; the answer's height animates. */
export function Accordion({ items, className, tone = "light" }: { items: { q: string; a: React.ReactNode }[]; className?: string; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const dark = tone === "dark";
  return (
    <div className={cn("border-t", dark ? "border-white/15" : "border-ink/20", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={cn("border-b", dark ? "border-white/15" : "border-rule")}>
            <h3>
              <button
                type="button"
                id={`${uid}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-btn sm:text-lg",
                  dark ? "text-white" : "text-ink",
                )}
              >
                {it.q}
                <span aria-hidden className="relative h-4 w-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 bg-orange" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-4 w-0.5 -translate-x-1/2 bg-orange transition-transform duration-300 motion-reduce:transition-none",
                      isOpen && "scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${uid}-a-${i}`}
                  role="region"
                  aria-labelledby={`${uid}-q-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className={cn("max-w-[46rem] pb-6 text-base leading-relaxed", dark ? "text-white/75" : "text-ink-2")}>{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
