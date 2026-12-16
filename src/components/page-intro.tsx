import { PageOpening } from "@/components/site/ui";

/** Opening for legal pages: the same navy band as every other inner page. */
export function PageIntro({
  title,
  lead,
  crumbs,
}: {
  label?: string;
  title: string;
  lead?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return <PageOpening title={title} lead={lead} crumbs={crumbs} />;
}

/** Long-form text on a white ground. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-paper py-16 text-ink [color-scheme:light] lg:py-24">
      <div className="wrap">
        <div className="max-w-[68ch] space-y-5 text-[1.0625rem] leading-relaxed text-ink-2 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-orange [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2]:pt-8 [&_h2]:font-serif [&_h2]:text-[1.5rem] [&_h2]:font-normal [&_h2]:text-ink [&_h3]:font-normal [&_h3]:text-ink">
          {children}
        </div>
      </div>
    </div>
  );
}
