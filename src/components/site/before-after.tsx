"use client";

import Image from "next/image";
import { useId, useState } from "react";

type Pic = { src: string; alt: string; label: string };

/** Two photos of the same spot with a slider between them. Keyboard: the range input. */
export function BeforeAfter({
  before,
  after,
  width,
  height,
  className,
  sizes = "(min-width: 1024px) 30rem, 90vw",
}: {
  before: Pic;
  after: Pic;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className={className}>
      <div className="relative overflow-hidden bg-black select-none" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image src={after.src} alt={after.alt} fill className="object-cover" sizes={sizes} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before.src} alt={before.alt} fill className="object-cover" sizes={sizes} />
        </div>
        <div aria-hidden className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-semibold text-ink shadow">
            ‹ ›
          </span>
        </div>
        <span className="absolute top-3 left-3 bg-navy/85 px-2.5 py-1 text-sm text-white">{before.label}</span>
        <span className="absolute top-3 right-3 bg-navy/85 px-2.5 py-1 text-sm text-white">{after.label}</span>
        <label htmlFor={id} className="sr-only">
          Slide to compare {before.label} and {after.label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </figure>
  );
}
