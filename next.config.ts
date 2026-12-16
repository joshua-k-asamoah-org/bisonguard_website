import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is. Our host times out converting large images on the
  // fly, and every image here is already a sized WebP.
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/adams", destination: "/platforms/adams", permanent: true },
      { source: "/tmc", destination: "/platforms/tmc", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/fms", destination: "/", permanent: true },
      { source: "/products", destination: "/platforms", permanent: true },
      { source: "/products/adams", destination: "/platforms/adams", permanent: true },
      { source: "/products/traffic-management", destination: "/platforms/tmc", permanent: true },
      { source: "/products/turnflow", destination: "/platforms/turnflow", permanent: true },
      { source: "/products/roadlogger", destination: "/platforms/roadlogger", permanent: true },
      { source: "/products/:slug", destination: "/platforms", permanent: true },
      { source: "/solutions", destination: "/services", permanent: true },
      { source: "/solutions/road-asset-inventory", destination: "/services/roadway-data-collection", permanent: true },
      { source: "/solutions/pavement-condition", destination: "/services/roadway-data-collection", permanent: true },
      { source: "/solutions/field-inspection", destination: "/services/roadway-data-collection", permanent: true },
      { source: "/solutions/traffic-studies", destination: "/services/traffic-data-collection", permanent: true },
      { source: "/solutions/traffic-operations", destination: "/services/traffic-management", permanent: true },
      { source: "/solutions/:slug", destination: "/services", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/work/:slug", destination: "/", permanent: true },
      { source: "/company", destination: "/about", permanent: true },
      { source: "/company/:slug", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
