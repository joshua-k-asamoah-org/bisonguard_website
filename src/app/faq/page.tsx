import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/faq";
import { FaqBrowser } from "@/components/site/faq-browser";
import { ClosingCta } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { faqGroups, productFaqs } from "@/content/faqs";
import { PhotoHero } from "@/components/site/photo-hero";

export const metadata: Metadata = {
  title: "Questions and answers",
  description: "Equipment, pilots, accuracy, exports and working with InfiniCity Labs: answers to the questions road agencies and engineers ask first.",
  alternates: { canonical: "/faq" },
};

const faqKey: Record<string, string> = { adams: "adams", tmc: "traffic-management", roadlogger: "roadlogger", turnflow: "turnflow" };

export default function FaqPage() {
  const groups = [
    ...faqGroups.map((g) => ({ id: g.id, title: g.title, items: g.items })),
    ...platforms.map((p) => ({ id: p.slug, title: p.name, items: productFaqs[faqKey[p.slug]] ?? [] })).filter((g) => g.items.length),
  ];
  return (
    <>
      <FaqJsonLd items={groups.flatMap((g) => g.items)} />
      <PhotoHero
        short
        photo={{ src: "/media/site/paving.webp", alt: "A paving machine laying fresh asphalt on a residential street", position: "50% 55%" }}
        section="FAQ"
        title="Questions and answers"
        lead="Equipment, accuracy, exports, the platforms and how we work with agencies. If yours is not here, a person on the team will reply."
        cta={{ label: "Ask a question", href: "/contact" }}
      />

      <section className="bg-mist pt-12 pb-20 text-ink [color-scheme:light] lg:pt-14 lg:pb-28">
        <div className="wrap">
          <div>
            <FaqBrowser groups={groups} />
          </div>
        </div>
      </section>

      <ClosingCta title="Still have a question?" lead="Ask the engineers who build the platforms. Write to us and a person on the team will reply." />
    </>
  );
}
