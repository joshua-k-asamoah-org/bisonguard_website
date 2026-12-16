/**
 * Hairline drawings of the roadway assets we extract, one per type.
 * Drawn on a 48 x 48 grid, stroke only, so they sit with the text.
 */
import { cn } from "@/lib/utils";

const paths: Record<string, React.ReactNode> = {
  // Octagonal stop sign on a post
  "Traffic signs": (
    <>
      <path d="M19 6 H29 L35 12 V22 L29 28 H19 L13 22 V12 Z" />
      <path d="M24 28 V44 M18 44 H30" />
    </>
  ),
  // Lane line and a turn arrow painted on the road
  "Pavement markings": (
    <>
      <path d="M6 44 L14 4 M42 44 L34 4" opacity={0.45} />
      <path d="M24 42 V26 Q24 18 30 18 H33" />
      <path d="M30 14 L34 18 L30 22" />
      <path d="M24 12 V8" />
    </>
  ),
  // Signal head on a pole, with a control cabinet at its foot
  "Signals and control cabinets": (
    <>
      <rect x="15" y="4" width="10" height="26" rx="2" />
      <circle cx="20" cy="10" r="2.6" />
      <circle cx="20" cy="17" r="2.6" />
      <circle cx="20" cy="24" r="2.6" className="fill-orange stroke-orange" />
      <path d="M20 30 V44" />
      <rect x="28" y="32" width="12" height="12" />
      <path d="M34 34 V42" opacity={0.5} />
    </>
  ),
  // W-beam rail on posts
  Guardrails: (
    <>
      <path d="M4 18 H44 M4 26 H44" />
      <path d="M4 22 H44" opacity={0.45} />
      <path d="M10 18 V44 M24 18 V44 M38 18 V44" />
      <path d="M2 44 H46" opacity={0.45} />
    </>
  ),
  // Ramp cut into a curb, with the tactile warning surface
  "Curb ramps": (
    <>
      <path d="M2 30 H12 L22 40 H46" />
      <path d="M2 40 H12 M22 40 H2" opacity={0.45} />
      <path d="M12 30 L22 40" />
      <circle cx="26" cy="36" r="0.9" className="fill-orange stroke-orange" />
      <circle cx="30" cy="36" r="0.9" className="fill-orange stroke-orange" />
      <circle cx="34" cy="36" r="0.9" className="fill-orange stroke-orange" />
      <circle cx="28" cy="33" r="0.9" className="fill-orange stroke-orange" />
      <circle cx="32" cy="33" r="0.9" className="fill-orange stroke-orange" />
    </>
  ),
  // Sidewalk slabs in perspective beside the curb line
  Sidewalks: (
    <>
      <path d="M14 44 L22 4 M34 44 L26 4" />
      <path d="M16.6 31 H31.4 M18.8 20 H29.2 M20.6 11 H27.4" />
      <path d="M40 44 L28 4" opacity={0.45} />
    </>
  ),
  // Street light pole with its arm and lamp
  Streetlights: (
    <>
      <path d="M14 44 V8 Q14 4 18 4 H32" />
      <path d="M28 4 H38 L36 8 H30 Z" />
      <path d="M33 10 V14 M29 11 L27 14 M37 11 L39 14" className="stroke-orange" />
      <path d="M8 44 H20" />
    </>
  ),
  // Storm drain inlet grate set into the curb
  "Storm drains": (
    <>
      <path d="M4 18 H44" opacity={0.45} />
      <rect x="10" y="24" width="28" height="16" />
      <path d="M15 24 V40 M20 24 V40 M25 24 V40 M30 24 V40 M35 24 V40" />
    </>
  ),
};

const studyPaths: Record<string, React.ReactNode> = {
  // A person walking and a bicycle at a crosswalk
  "Pedestrian and bicycle volumes": (
    <>
      <circle cx="13" cy="7" r="2.5" />
      <path d="M13 10 L12 20 L8 28 M12 20 L16 27 M12.5 13 L8 17 M12.5 13 L17 16" />
      <circle cx="28" cy="24" r="5" />
      <circle cx="42" cy="24" r="5" />
      <path d="M28 24 L33 15 H40 L42 24 M33 15 L36 24 H28 M31 12 H35 M40 15 L39 11 H42" />
      <path d="M4 36 H44 M4 42 H44" opacity={0.45} />
      <path d="M10 36 V42 M18 36 V42 M26 36 V42 M34 36 V42" className="stroke-orange" />
    </>
  ),
  // A speed gauge with its needle
  "Speed, travel time and delay": (
    <>
      <path d="M8 34 A16 16 0 1 1 40 34" />
      <path d="M8 34 H40" opacity={0.45} />
      <path d="M24 34 L33 22" className="stroke-orange" />
      <circle cx="24" cy="34" r="2" />
      <path d="M12 26 L14.5 27.5 M24 18 V21 M36 26 L33.5 27.5" />
    </>
  ),
  // Cars stacked up behind a stop line
  "Queue length": (
    <>
      <path d="M4 10 H44 M4 38 H44" opacity={0.45} />
      <path d="M38 14 V34" className="stroke-orange" />
      <rect x="27" y="19" width="8" height="10" rx="2" />
      <rect x="16" y="19" width="8" height="10" rx="2" />
      <rect x="5" y="19" width="8" height="10" rx="2" />
    </>
  ),
};

export function StudyIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-14 w-14", className)} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {studyPaths[name]}
    </svg>
  );
}

export function AssetIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-12 w-12", className)} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}
