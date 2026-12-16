import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/faq";
import { Accordion } from "@/components/site/motion-bits";
import { ClosingCta, PageOpening, Section } from "@/components/site/ui";
import { platforms } from "@/content/catalog";
import { faqGroups, productFaqs } from "@/content/faqs";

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
      <PageOpening
        title="Questions and answers"
        lead="Equipment, accuracy, exports, the platforms and how we work with agencies. If your question is not here, write to us and a person on the team will reply."
      />

      <Section labelledBy="faq-groups">
        <h2 id="faq-groups" className="sr-only">
          Questions by topic
        </h2>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Topics" className="lg:col-span-3">
            <ul className="border-t border-rule lg:sticky lg:top-24">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#q-${g.id}`} className="flex min-h-12 items-center justify-between border-b border-rule text-ink-2 hover:text-ink">
                    {g.title}
                    <span className="font-mono text-ink-3">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20 lg:col-span-9">
            {groups.map((g) => (
              <section key={g.id} id={`q-${g.id}`} aria-labelledby={`q-${g.id}-title`} className="scroll-mt-24">
                <h2 id={`q-${g.id}-title`} className="font-serif text-[1.75rem] font-bold">
                  {g.title}
                </h2>
                <Accordion items={g.items} className="mt-6" />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <ClosingCta title="Still have a question?" lead="Ask the engineers who build the platforms. Write to us and a person on the team will reply." />
    </>
  );
}
