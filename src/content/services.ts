/*
 * The four service lines, from the supervisor's "Landing page v2 · Services"
 * copy and the service groups agreed in December 2026.
 */

export type Service = {
  slug: string;
  short: string;
  title: string;
  summary: string;
  body: string;
  groups: { title: string; items: string[] }[];
  deliverables: string;
  image: { src: string; alt: string; position?: string };
  diagram: "pci" | "turning" | "conflict" | "live";
};

export const services: Service[] = [
  {
    slug: "roadway-data",
    short: "Roadway data and engineering",
    title: "Roadway data collection and engineering",
    summary: "Pavement condition, roadway assets and field defects, surveyed from video and rated by engineers.",
    body: "Network-level condition and asset data for maintenance planning and capital programming. Roadway video is processed by AI models that detect and quantify surface distresses and roadway assets, and every result is reviewed by our engineers before delivery.",
    groups: [
      {
        title: "Pavement condition surveys",
        items: [
          "Automated detection of cracking, potholes, patching and other surface distresses",
          "Distress type, severity and extent rated in line with ASTM D6433",
          "Segment-level PCI scores mapped in GIS, with repeat surveys to track deterioration",
        ],
      },
      {
        title: "Asset extraction",
        items: [
          "Signs, markings, signals, guardrails, curb ramps, sidewalks, streetlights and storm drains",
          "Sign inventories with MUTCD codes, locations and visual condition",
          "Extraction from our collection runs or from imagery you already have",
        ],
      },
      {
        title: "RoadLogger mobile collection",
        items: [
          "A standard smartphone records geotagged video, GPS and motion data on routine drives",
          "Crews report defects, damaged assets and debris from the field",
          "Reports become trackable cases in the Road Operation Center",
        ],
      },
    ],
    deliverables: "PCI by segment, a geolocated asset inventory with reference imagery, GIS layers and a network condition report.",
    image: { src: "/media/hero/roadlogger.webp", alt: "Cracked asphalt with the distressed area marked in yellow", position: "50% 50%" },
    diagram: "pci",
  },
  {
    slug: "traffic-data",
    short: "Traffic data collection",
    title: "Traffic data collection",
    summary: "Engineering-grade counts and studies from existing agency cameras or temporary field deployments.",
    body: "Video-based collection captures vehicle, pedestrian and bicycle activity at intersections and along corridors. Every dataset is reviewed by an engineer before delivery.",
    groups: [
      {
        title: "Counts and studies",
        items: [
          "Turning movement counts by approach and movement, in 15-minute intervals",
          "Vehicle classification using the FHWA 13-category scheme",
          "Pedestrian and bicycle volume counts",
          "Speed, travel time and delay studies",
          "Queue length studies at signalized and unsignalized intersections",
        ],
      },
    ],
    deliverables: "Count summaries, annotated video and technical memoranda.",
    image: { src: "/media/products/turnflow/camera9-annotated.webp", alt: "An intersection camera view with a counting zone drawn on each approach", position: "50% 50%" },
    diagram: "turning",
  },
  {
    slug: "transportation-intelligence",
    short: "Transportation intelligence",
    title: "Transportation intelligence assessment and analysis",
    summary: "Pavement, asset, traffic and safety data combined into decisions on risk and investment.",
    body: "Our analysts combine pavement, asset, traffic and safety data to assess network performance, identify risk and prioritize investment. Findings are delivered in reports and dashboards that decision makers and stakeholders can use directly.",
    groups: [
      {
        title: "Assessments",
        items: [
          "Intersection safety audits using surrogate safety measures (TTC and PET), reviewed with crash history",
          "Signal retiming and arterial coordination, with before-and-after evaluation",
          "Maintenance prioritization by condition, risk and budget",
          "Network performance reporting across condition, safety and operations",
        ],
      },
    ],
    deliverables: "Technical reports, prioritized recommendations and performance dashboards.",
    image: { src: "/media/hero/company.webp", alt: "A city highway interchange at night, seen from above", position: "50% 50%" },
    diagram: "conflict",
  },
  {
    slug: "traffic-management",
    short: "Traffic management solutions",
    title: "Traffic management solutions",
    summary: "Live and recorded camera analytics for operations teams, on the platform our studies run on.",
    body: "Our Traffic Management Control System processes live and recorded camera feeds to monitor intersection operations, automate traffic studies and detect safety events across urban networks. We deploy it on your cameras and support your team in running it.",
    groups: [
      {
        title: "Operations",
        items: [
          "Live and recorded video analytics on the cameras you already run",
          "Automated turning movement counts and traffic studies",
          "Safety event detection and review",
          "Volume, speed, occupancy and density for every monitored approach",
        ],
      },
    ],
    deliverables: "A configured operations platform, scheduled studies and alerts your team can act on.",
    image: { src: "/media/site/control-room.webp", alt: "A roadway camera view with vehicles, signs and lane markings detected", position: "50% 50%" },
    diagram: "live",
  },
];

export const approach = [
  { title: "Project scoping", text: "We confirm the network, assets, study periods and objectives with your team." },
  {
    title: "Field data collection",
    text: "Vehicle-mounted cameras, smartphones running RoadLogger or existing agency cameras capture the data.",
  },
  {
    title: "AI processing and quality review",
    text: "Computer vision extracts distresses, assets, counts and conflicts, and engineers validate every result.",
  },
  {
    title: "Analysis and delivery",
    text: "Condition ratings, inventories, studies and recommendations, in reports and GIS-ready formats.",
  },
];

export const clients = [
  { title: "State DOTs", text: "Network-level pavement and asset programs, corridor studies and safety assessments." },
  { title: "Cities, counties and municipalities", text: "Pavement management, sign inventories, intersection safety and daily road operations." },
  { title: "MPOs and regional agencies", text: "Traffic data for regional planning, safety action plans and grant applications." },
  { title: "Engineering firms", text: "Data collection and asset extraction support for traffic impact studies and design projects." },
];
