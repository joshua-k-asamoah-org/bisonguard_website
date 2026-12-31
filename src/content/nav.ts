/**
 * Header navigation. Items with `panel` open a full-width panel; items with
 * only `href` are ordinary links. Services and products come from catalog.ts.
 */
import { platforms, services } from "@/content/catalog";

export type NavLink = { label: string; href: string; description?: string; status?: string };
export type NavGroup = { heading?: string; links: NavLink[] };
export type NavPanel = {
  intro: string;
  all: { label: string; href: string };
  groups: NavGroup[];
};
export type NavItem = { id: string; label: string; href: string; panel?: NavPanel };

const serviceLink = (s: (typeof services)[number]): NavLink => ({ label: s.name, href: s.href, description: s.line });

export const nav: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  {
    id: "services",
    label: "Services",
    href: "/services",
    panel: {
      intro: "Start from the problem. Each service covers the method and the deliverables.",
      all: { label: "All services", href: "/services" },
      groups: [
        { heading: "Roads and assets", links: services.filter((s) => s.group === "Roads and assets").map(serviceLink) },
        { heading: "Traffic", links: services.filter((s) => s.group === "Traffic").map(serviceLink) },
      ],
    },
  },
  {
    id: "products",
    label: "Products",
    href: "/products",
    panel: {
      intro: "The software behind our services, available to agencies that want to run studies and manage their network in-house.",
      all: { label: "All products", href: "/products" },
      groups: [{ links: platforms.map((p) => ({ label: p.name, href: p.href, description: p.line })) }],
    },
  },
  {
    id: "research",
    label: "Research",
    href: "/research",
    panel: {
      intro: "Applied research in computer vision and transportation engineering, carried into the services and products.",
      all: { label: "Research overview", href: "/research" },
      groups: [
        {
          links: [
            { label: "Pavement analysis", href: "/research#pavement", description: "Condition indices from images, roughness from phone sensors" },
            { label: "Traffic safety", href: "/research#traffic-safety", description: "Anomalies, violations and driver behaviour in video" },
            { label: "Multimodal AI", href: "/research#multimodal", description: "Vision-language models that answer questions about road video" },
            { label: "Mobility", href: "/research#mobility", description: "Traffic prediction and traffic parameters from sensors" },
          ],
        },
      ],
    },
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    panel: {
      intro: "A smart infrastructure company serving transportation agencies and municipalities.",
      all: { label: "About InfiniCity Labs", href: "/about" },
      groups: [
        {
          links: [
            { label: "About us", href: "/about", description: "Who we are, where we come from and how we work" },
            { label: "Our team", href: "/about#team", description: "The engineers and researchers behind the work" },
            { label: "Our approach", href: "/approach", description: "The four steps of every engagement" },
            { label: "Who we serve", href: "/who-we-serve", description: "State DOTs, local agencies, MPOs and engineering firms" },
            { label: "Contact", href: "/contact", description: "Mon to Fri, 8:00 AM to 5:00 PM CT" },
          ],
        },
      ],
    },
  },
];
