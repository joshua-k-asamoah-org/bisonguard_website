/**
 * The four services and four products. The header menu, footer, home page and
 * overview pages all read from here, so a name or link changes in one place.
 */

export type Img = { src: string; alt: string; width: number; height: number };

export type Service = {
  slug: string;
  href: string;
  name: string;
  /** Short name for tight places */
  short: string;
  group: "Roads and assets" | "Traffic";
  /** One line for menus */
  line: string;
  /** Two sentences for overviews */
  summary: string;
  /** Longer paragraph for the home page */
  overview: string;
  covers: string[];
  deliverables: string;
  image: Img;
};

export const services: Service[] = [
  {
    slug: "roadway-data-collection",
    href: "/services/roadway-data-collection",
    name: "Roadway data collection and engineering services",
    short: "Roadway data and engineering",
    group: "Roads and assets",
    line: "Pavement condition, roadway assets and field reporting, collected and rated",
    summary:
      "Pavement condition surveys scored on the index your agency uses, roadway asset inventories with MUTCD sign codes, and smartphone collection with RoadLogger. Every result is checked by an engineer before it reaches you.",
    overview:
      "We collect and process roadway data as often as your drives happen, not once a year. Capture is flexible: RoadLogger turns a smartphone into a survey tool, and our processing works with the camera setup that best fits each network and project. Computer vision then rates pavement surfaces and catalogs signs, markings and other roadside assets. The result is an up-to-date, objective picture of your roads, ready to guide maintenance planning and investment.",
    covers: ["Pavement condition surveys and PCI", "Asset extraction and sign inventories", "RoadLogger mobile data collection"],
    deliverables: "PCI by segment, a geolocated asset inventory, distress and asset imagery, GIS layers and a network condition report.",
    image: {
      src: "/images/app/adams-06-recordings-sensor-chart.webp",
      alt: "The recordings workspace: a library of survey legs, the selected recording's road video and its accelerometer readings on three axes",
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "traffic-data-collection",
    href: "/services/traffic-data-collection",
    name: "Traffic data collection",
    short: "Traffic data collection",
    group: "Traffic",
    line: "Turning movement counts, vehicle classes, pedestrians, speed and queues",
    summary:
      "Video-based counts at intersections and along corridors, from your existing cameras or our temporary deployments. Turning movements in 15-minute intervals, FHWA vehicle classes, pedestrian and bicycle volumes, speed, delay and queues.",
    overview:
      "We turn video into detailed traffic data for intersections and corridors, from cameras already in place or setups deployed for the study. Every road user is detected, classified and tracked, producing turning movement counts, vehicle classification, pedestrian and bicycle volumes, speeds, delay and queue lengths. Results are reported in standard count intervals and vehicle classes that match the local practice of each market.",
    covers: ["Turning movement counts", "FHWA 13-category classification", "Pedestrian, bicycle, speed and queue studies"],
    deliverables: "Count summaries, annotated video and technical memoranda.",
    image: {
      src: "/images/app/turnflow-01b-project-dashboard.webp",
      alt: "The Turnflow dashboard for a vehicle counting project: counting and monitoring sessions, the latest count by movement and the latest traffic intelligence session",
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "traffic-intelligence",
    href: "/services/traffic-intelligence",
    name: "Transportation intelligence assessment and analysis",
    short: "Transportation intelligence and analysis",
    group: "Traffic",
    line: "Safety audits, signal retiming, maintenance priorities and network reporting",
    summary:
      "We combine pavement, asset, traffic and safety data to find where the risk is and where the money should go. Findings arrive as reports and dashboards your decision makers can use directly.",
    overview:
      "We bring pavement, asset, traffic and safety data together to show where the risks are and where investment will do the most good. Our analysis covers intersection safety reviews, signal timing and coordination, maintenance prioritization and network performance tracking. Findings come back as clear reports and dashboards that decision makers can act on directly.",
    covers: ["Intersection safety audits", "Signal retiming and coordination", "Maintenance prioritization and performance reporting"],
    deliverables: "Technical reports, prioritized recommendations and performance dashboards.",
    image: {
      src: "/media/products/turnflow/analysis.webp",
      alt: "A traffic intelligence view in Turnflow: movement volumes by approach and a diagram of the paths through the intersection",
      width: 1235,
      height: 867,
    },
  },
  {
    slug: "traffic-management",
    href: "/services/traffic-management",
    name: "Traffic management solutions",
    short: "Traffic management",
    group: "Traffic",
    line: "Live and recorded camera monitoring, automated studies and safety events",
    summary:
      "We set up and run the Traffic Management Control System on your camera network: live and recorded feeds, intersection operations monitoring, automated turning movement counts and safety event review.",
    overview:
      "Our Traffic Management Control System brings an agency's traffic cameras into one view, with a live camera wall and an interactive camera map for monitoring intersection operations. Recordings can be scheduled or captured when incidents happen, and computer vision turns that footage into automated traffic counts and flags safety events for review. The system can connect to an existing camera network or be deployed with new cameras where coverage is limited or doesn't exist.",
    covers: ["Live camera wall and camera map", "Scheduled and incident recordings", "Automated counts and safety event review"],
    deliverables: "A configured TMC workspace, recordings, traffic studies and event reports for your operations team.",
    image: {
      src: "/media/products/tmc/results.webp",
      alt: "A TMC analysis result: a highway camera with a box drawn on a large bus or truck, beside volume, speed and occupancy figures",
      width: 1719,
      height: 865,
    },
  },
];

export type Platform = {
  slug: string;
  href: string;
  name: string;
  fullName?: string;
  line: string;
  summary: string;
  capabilities: string[];
  image: Img & { frame: "browser" | "phone"; title?: string };
  signIn?: string;
};

export const platforms: Platform[] = [
  {
    slug: "adams",
    href: "/products/adams",
    name: "AdAMS",
    fullName: "Advanced Asset and Infrastructure Management System",
    line: "Pavement condition, asset inventories, recordings and work orders on one map",
    summary:
      "A cloud platform for monitoring, analyzing and managing a roadway network. Pavement condition, asset inventories, field recordings and work orders sit together on one map.",
    capabilities: [
      "Signs located and coded to MUTCD, with the frame each was found in",
      "Pavement distress and condition segments mapped across the network",
      "Work orders, reports, sharing, user roles and an API",
    ],
    image: {
      src: "/images/app/adams-01-fargo-asset-map-sign-R1-4.webp",
      alt: "The AdAMS assets map with sign markers along the survey routes and the record for an R1-4 sign open, with its photo, MUTCD code and GPS position",
      width: 1600,
      height: 1000,
      frame: "browser",
      title: "AdAMS · Assets map",
    },
    signIn: "https://app.infinicitylabs.org",
  },
  {
    slug: "tmc",
    href: "/products/tmc",
    name: "TMC",
    fullName: "Traffic Management Control System",
    line: "Live and recorded camera feeds, traffic studies and safety events",
    summary:
      "Processes live and recorded camera feeds to monitor intersection operations, automate traffic studies and flag safety events across a city network.",
    capabilities: [
      "Every connected camera on one map and one live wall",
      "Recordings on a schedule or started when an incident unfolds",
      "Volume, speed, occupancy and density from the footage",
    ],
    image: {
      src: "/media/products/tmc/card-analysis.webp",
      alt: "A TMC analysis summary for a highway camera, with a detected bus or truck boxed in the frame and its measures beside it",
      width: 1456,
      height: 908,
      frame: "browser",
      title: "TMC · Analysis",
    },
    signIn: "https://app.infinicitylabs.org",
  },
  {
    slug: "roadlogger",
    href: "/products/roadlogger",
    name: "RoadLogger",
    line: "A smartphone as a roadway data collection instrument",
    summary:
      "Inspectors and crews record geotagged video, GPS and motion data on routine drives and report defects as they find them. Recordings sync to the cloud and reports become cases in the Road Operation Center.",
    capabilities: [
      "Video, GPS, accelerometer and gyroscope from a phone on the dashboard",
      "Defects, damaged assets and debris reported from the field",
      "Cases ranked by severity on a shared map, followed to repair",
    ],
    image: {
      src: "/images/real/roadlogger-phone-giffard.webp",
      alt: "RoadLogger on a phone: recording 1 of 6 from the Giffard to Downtown route, a road frame and the GPS trace with 60 points",
      width: 322,
      height: 700,
      frame: "phone",
    },
    signIn: "https://app.infinicitylabs.org",
  },
  {
    slug: "turnflow",
    href: "/products/turnflow",
    name: "Turnflow",
    line: "Turning movement counts from intersection video",
    summary:
      "Draw the approaches on an intersection camera, run the count and review every passage. Turnflow returns movement counts by interval and an engineering report.",
    capabilities: [
      "Zones drawn on each approach of a recorded or public camera",
      "Twelve movements counted, each passage kept as evidence",
      "Results compared, reviewed and exported as a report",
    ],
    image: {
      src: "/media/products/turnflow/camera9-annotated.webp",
      alt: "Turnflow's annotated output for Camera 9: tracked vehicles boxed at the intersection and the movement counts beside the video",
      width: 1920,
      height: 1080,
      frame: "browser",
      title: "Turnflow · Annotated output",
    },
    signIn: "https://turnflow.infinicitylabs.org/signin",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
export const getPlatform = (slug: string) => platforms.find((p) => p.slug === slug)!;
