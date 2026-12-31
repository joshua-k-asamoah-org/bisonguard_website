"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** A silent looping clip with a pause button. It stays paused for visitors who ask for reduced motion. */
export function LoopVideo({ src, poster, label, width, height, className }: { src: string; poster: string; label: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        width={width}
        height={height}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={className}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute right-3 bottom-3 flex h-11 w-11 cursor-pointer items-center justify-center bg-navy/85 text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
      >
        {playing ? <Pause aria-hidden className="h-4 w-4 fill-current" strokeWidth={0} /> : <Play aria-hidden className="h-4 w-4 fill-current" strokeWidth={0} />}
      </button>
    </div>
  );
}
