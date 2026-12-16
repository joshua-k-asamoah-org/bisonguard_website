import { cn } from "@/lib/utils";

/*
 * One drawn icon per service. Line art in ink at 1.5 px on a 72 px grid,
 * with a single orange accent. The accent (class "svc-accent") moves a
 * little when the surrounding card (".group") is hovered.
 */

const accent = "svc-accent text-orange transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-box:fill-box]";

function Frame({ children, className, label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      width={72}
      height={72}
      className={cn("block text-ink", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {children}
    </svg>
  );
}

/** Roadway data: a phone on the dashboard looking down a road, with a crack found on the surface. */
function RoadwayIcon({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {/* horizon and road edges */}
      <path d="M26 24 H70" />
      <path d="M12 66 L36 24 M66 66 L46 24" />
      {/* centre line */}
      <path d="M40.8 28 L40.5 33 M40.2 39 L39.9 45 M39.6 52 L39.3 60" />
      {/* phone with its lens */}
      <rect x="4" y="5" width="15" height="25" rx="3" />
      <path d="M9 26 H14" />
      <circle cx="11.5" cy="10.5" r="1.6" />
      {/* the crack */}
      <g className={cn(accent, "group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]")}>
        <path d="M48 62 L52 56 L50 51 L55 46 L54 41" stroke="currentColor" strokeWidth={2} />
      </g>
    </Frame>
  );
}

/** Traffic data: a four-leg intersection, one turning movement and the camera that counts it. */
function TrafficDataIcon({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {/* the two roads */}
      <path d="M26 4 V26 H4 M4 46 H26 V68 M46 68 V46 H68 M68 26 H46 V4" />
      {/* southbound through movement */}
      <path d="M31 6 V21" />
      <path d="M28 18 L31 22 L34 18" />
      {/* camera on its arm */}
      <path d="M67 6 V21 M67 12 H62" />
      <rect x="53" y="9" width="9" height="6" rx="1.2" />
      <path d="M53 10.5 L50.5 9.5 V14.5 L53 13.5" />
      {/* left turn */}
      <g className={cn(accent, "group-hover:-translate-x-[2px]")}>
        <path d="M40 66 V42 Q40 31 29 31 H17" stroke="currentColor" strokeWidth={2} />
        <path d="M21 27 L17 31 L21 35" stroke="currentColor" strokeWidth={2} />
      </g>
    </Frame>
  );
}

/** Traffic intelligence: a study sheet with two vehicle paths and the conflict point where they cross. */
function IntelligenceIcon({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {/* the sheet with a folded corner */}
      <path d="M12 6 H48 L60 18 V66 H12 Z" />
      <path d="M48 6 V18 H60" />
      <path d="M19 14 H38" />
      {/* two paths through the intersection */}
      <path d="M18 58 C30 52 40 40 52 26" />
      <path d="M18 34 H54" />
      <path d="M50 30 L54 34 L50 38" />
      {/* severity bars */}
      <path d="M20 62 H30 M34 62 H40" />
      {/* the conflict point */}
      <g className={cn(accent, "group-hover:scale-[1.25]")}>
        <circle cx="38.5" cy="34" r="4" fill="currentColor" stroke="none" />
      </g>
    </Frame>
  );
}

/** Traffic management: a signal head beside an operations monitor showing a live camera view. */
function ManagementIcon({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {/* signal head on its pole */}
      <rect x="5" y="14" width="13" height="32" rx="3" />
      <circle cx="11.5" cy="30" r="3" />
      <circle cx="11.5" cy="39" r="3" />
      <path d="M11.5 46 V66 M6 66 H17" />
      {/* monitor and stand */}
      <rect x="25" y="10" width="43" height="30" rx="2" />
      <path d="M46.5 40 V48 M38 48 H55" />
      {/* camera view: a road to the horizon and a vehicle */}
      <path d="M30 38 L44 15 M63 38 L49 15" />
      <rect x="43" y="27" width="7" height="5" rx="1" />
      {/* the lit light */}
      <g className={cn(accent, "group-hover:scale-[1.2]")}>
        <circle cx="11.5" cy="21" r="3" fill="currentColor" stroke="none" />
      </g>
    </Frame>
  );
}

const icons: Record<string, (p: { className?: string }) => React.ReactElement> = {
  "roadway-data-collection": RoadwayIcon,
  "traffic-data-collection": TrafficDataIcon,
  "traffic-intelligence": IntelligenceIcon,
  "traffic-management": ManagementIcon,
};

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = icons[slug];
  return Icon ? <Icon className={className} /> : null;
}
