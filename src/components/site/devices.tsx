import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScaleIn } from "@/components/site/motion-bits";

/** The six screens from the advisor's write-up, kept in one place. */
export const real = {
  assetsMap: {
    src: "/images/app/adams-01-fargo-asset-map-sign-R1-4.webp",
    width: 1600,
    height: 1000,
    alt: "The AdAMS assets map of Fargo: signs found on survey routes, with the record for an R1-4 sign open beside the map, showing its photo, MUTCD code and GPS position",
  },
  roc: {
    src: "/images/real/road-operation-center.webp",
    width: 1293,
    height: 727,
    alt: "The Road Operation Center: defect cases from RoadLogger on a map of Fargo, with open cases, severity and status",
  },
  annotate: {
    src: "/images/real/adams-annotate-r3-7-r8-3.webp",
    width: 1285,
    height: 727,
    alt: "The AdAMS annotation tool on a survey frame, with a sign labelled R3-7 and R8-3",
  },
  turnflow: {
    src: "/images/app/turnflow-01b-project-dashboard.webp",
    width: 1600,
    height: 1000,
    alt: "The Turnflow dashboard for a vehicle counting project: counting and monitoring sessions, the latest count by movement and the latest traffic intelligence session",
  },
  recordings: {
    src: "/images/app/adams-06-recordings-sensor-chart.webp",
    width: 1600,
    height: 1000,
    alt: "The recordings workspace: a library of survey legs, the selected recording's road video and its accelerometer readings on three axes",
  },
  phone: {
    src: "/images/real/roadlogger-phone-giffard.webp",
    width: 322,
    height: 700,
    alt: "RoadLogger on a phone: recording 1 of 6 from the Giffard to Downtown route, with a road frame and the GPS trace",
  },
} as const;

/** Screens from the live apps (public/images/app), each 1600 px wide or more. */
export const app = {
  adamsDashboard: {
    src: "/images/app/adams-10-dashboard.webp",
    width: 1600,
    height: 1000,
    alt: "The AdAMS dashboard: projects, work orders, analyses and recordings, with the latest report and a map of traffic signs",
  },
  pavement: {
    src: "/images/app/adams-02-fargo-pavement-condition-iri.webp",
    width: 1600,
    height: 1000,
    alt: "The AdAMS map of Fargo with the pavement condition layer on: surveyed segments coloured by condition and one segment's IRI value open",
  },
  crack: {
    src: "/images/app/adams-03-crack-detection-frame.webp",
    width: 1920,
    height: 1093,
    alt: "A survey frame from a vehicle-mounted camera with a crack in the asphalt boxed by the detection model",
  },
  signInventory: {
    src: "/images/app/adams-04-sign-inventory-mutcd.webp",
    width: 1600,
    height: 1000,
    alt: "The AdAMS sign inventory: each detected sign with its MUTCD class, detection confidence, coordinates, source recording and status",
  },
  report: {
    src: "/images/app/adams-09-report-viewer.webp",
    width: 1600,
    height: 1000,
    alt: "A network condition report open in the AdAMS report viewer, at the distress detection chapter with its executive summary and survey basis",
  },
  rocDashboard: {
    src: "/images/app/roc-07a-dashboard.webp",
    width: 1600,
    height: 1000,
    alt: "The Road Operation Center dashboard: open and high-priority defect cases, inspections, the case lifecycle from open to resolved and the defect network map",
  },
  rocCase: {
    src: "/images/app/roc-07b-defect-case.webp",
    width: 1600,
    height: 1000,
    alt: "A defect case in the Road Operation Center for a transverse crack: severity, inspection visits, operational status, linked work orders and the inspection history",
  },
  movementZones: {
    src: "/images/app/turnflow-02-movement-zones.webp",
    width: 1600,
    height: 1000,
    alt: "Setting up a count in Turnflow: the movement paths traced over an intersection camera frame, with each movement listed beside it",
  },
  intervals: {
    src: "/images/app/turnflow-03-15min-volumes.webp",
    width: 1600,
    height: 1000,
    alt: "Turnflow's time patterns: vehicle volumes in 15-minute intervals and the observed peak hour with its quarter-hour volumes",
  },
  classMix: {
    src: "/images/app/turnflow-04-movements-class-mix.webp",
    width: 1600,
    height: 1000,
    alt: "Turnflow count results: the count for each turning movement, the vehicle class mix, and pedestrian crossings and bicycles counted separately",
  },
  tracked: {
    src: "/images/app/turnflow-05-tracked-vehicles.webp",
    width: 2400,
    height: 1470,
    alt: "A Turnflow traffic movement report: intersection video with each tracked vehicle boxed and labelled, and the confirmed passages by movement and vehicle class",
  },
  exports: {
    src: "/images/app/turnflow-06-export-buttons.webp",
    width: 646,
    height: 130,
    alt: "Turnflow's export buttons: counts CSV, events CSV, session JSON, 15-minute TMC, Synchro UTDF, FHWA TMAS, engineering report and annotated MP4",
  },
} as const;

type Shot = { src: string; width: number; height: number; alt: string };

/** A desktop screen: thin dark bezel, rounded corners, a soft shadow. */
export function Desktop({
  shot,
  className,
  priority,
  light,
  sizes = "(min-width: 1280px) 1000px, 100vw",
}: {
  shot: Shot;
  className?: string;
  priority?: boolean;
  /** A pale bezel for screens on white grounds */
  light?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl p-1.5 shadow-[0_30px_60px_-20px_rgba(12,15,22,0.45),0_12px_24px_-12px_rgba(12,15,22,0.3)] sm:p-2",
        light ? "bg-white ring-1 ring-rule" : "bg-[#0b0d12] ring-1 ring-black/40",
        className,
      )}
    >
      <div className="overflow-hidden rounded-md">
        <ScaleIn>
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} priority={priority} sizes={sizes} className="block h-auto w-full" />
        </ScaleIn>
      </div>
    </div>
  );
}

/** The RoadLogger phone. The screenshot already carries the handset's frame. */
export function Phone({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={real.phone.src}
      alt={real.phone.alt}
      width={real.phone.width}
      height={real.phone.height}
      priority={priority}
      sizes="16rem"
      className={cn("h-auto drop-shadow-[0_24px_30px_rgba(12,15,22,0.45)]", className)}
    />
  );
}

/** Desktop screen with the phone over one corner. */
export function DeskAndPhone({
  shot,
  phoneAt = "left",
  className,
  priority,
  light,
  sizes,
}: {
  shot: Shot;
  phoneAt?: "left" | "right";
  className?: string;
  priority?: boolean;
  light?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative", phoneAt === "left" ? "pl-[8%]" : "pr-[8%]", "pb-[6%]", className)}>
      <Desktop shot={shot} priority={priority} light={light} sizes={sizes} />
      <Phone
        priority={priority}
        className={cn("absolute bottom-0 w-[17%] max-w-[15rem]", phoneAt === "left" ? "left-0" : "right-0")}
      />
    </div>
  );
}
