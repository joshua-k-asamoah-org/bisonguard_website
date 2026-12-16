import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScaleIn } from "@/components/site/motion-bits";

/** The six screens from the advisor's write-up, kept in one place. */
export const real = {
  assetsMap: {
    src: "/images/real/adams-assets-map-fargo.webp",
    width: 1293,
    height: 714,
    alt: "The AdAMS assets map of Fargo: signs found on survey routes, with the record for a Do Not Enter sign open beside the map",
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
    src: "/images/real/turnflow-vehicle-counting.webp",
    width: 1293,
    height: 738,
    alt: "The Turnflow dashboard for a vehicle counting project: vehicles counted, movement passages and the annotated output from an intersection camera",
  },
  recordings: {
    src: "/images/real/adams-recordings-gyroscope.webp",
    width: 1293,
    height: 727,
    alt: "An AdAMS recording: the survey video beside its route and the gyroscope readings for the drive",
  },
  phone: {
    src: "/images/real/roadlogger-phone-giffard.webp",
    width: 322,
    height: 700,
    alt: "RoadLogger on a phone: recording 1 of 6 from the Giffard to Downtown route, with a road frame and the GPS trace",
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
