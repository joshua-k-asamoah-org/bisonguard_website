"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type DashboardView = {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** The screenshot is on a white ground. */
  light?: boolean;
};

/** A row of view buttons over one framed screenshot. Sits on a navy ground. */
export function DashboardViews({ views, className }: { views: DashboardView[]; className?: string }) {
  const [cur, setCur] = useState(0);
  const shot = views[cur];

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div role="group" aria-label="Dashboard views" className="flex flex-wrap gap-2">
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-pressed={i === cur}
            onClick={() => setCur(i)}
            className={cn(
              "min-h-11 cursor-pointer border px-[1.125rem] text-[0.9375rem] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
              i === cur ? "border-orange bg-orange text-ink" : "border-line bg-transparent text-white/85 hover:border-white/50 hover:text-white",
            )}
          >
            {v.label}
          </button>
        ))}
      </div>
      <figure className="flex flex-col gap-3.5">
        <div className="border border-line bg-[#0f1526] p-3">
          <div aria-hidden className="flex gap-1.5 pb-3 pl-0.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <div className={cn("relative aspect-[2/1] overflow-hidden", shot.light ? "bg-[#f3f4f6]" : "bg-[#0f1317]")}>
            <Image key={shot.src} src={shot.src} alt={shot.alt} fill sizes="(min-width: 1280px) 1176px, 100vw" className="object-contain" />
          </div>
        </div>
        <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-[0.9375rem] text-white/70">
          <span>{shot.caption}</span>
          <span className="font-mono text-[0.8125rem] text-white/50">
            View {cur + 1} of {views.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
