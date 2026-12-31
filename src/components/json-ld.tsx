/** Structured data for search engines. Each helper prints one JSON-LD script. */
import { site } from "@/content/site";
import type { Platform, Service } from "@/content/catalog";

const abs = (path: string) => `${site.url}${path}`;
const publisher = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(it.href ? { item: abs(it.href) } : {}) })),
      }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: Service }) {
  return (
    <JsonLd
      data={{
        "@type": "Service",
        name: service.name,
        description: service.summary,
        url: abs(service.href),
        serviceType: service.covers,
        audience: { "@type": "Audience", audienceType: "Transportation agencies, municipalities and engineering firms" },
        provider: publisher,
      }}
    />
  );
}

export function ProductJsonLd({ product }: { product: Platform }) {
  return (
    <JsonLd
      data={{
        "@type": "SoftwareApplication",
        name: product.name,
        ...(product.fullName ? { alternateName: product.fullName } : {}),
        description: product.summary,
        url: abs(product.href),
        image: abs(product.image.src),
        applicationCategory: "BusinessApplication",
        operatingSystem: product.slug === "roadlogger" ? "Mobile" : "Web",
        featureList: product.capabilities,
        publisher,
      }}
    />
  );
}
