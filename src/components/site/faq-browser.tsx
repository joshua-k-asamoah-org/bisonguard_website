"use client";

import { useMemo, useState } from "react";
import { Accordion } from "@/components/site/motion-bits";
import { cn } from "@/lib/utils";
import type { FaqGroup } from "@/content/faqs";

/** Search box and topic chips over every question on the site. */
export function FaqBrowser({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => !topic || g.id === topic)
      .map((g) => ({ ...g, items: q ? g.items.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q)) : g.items }))
      .filter((g) => g.items.length);
  }, [groups, query, topic]);

  const chip = (active: boolean) =>
    cn(
      "inline-flex min-h-10 items-center rounded-full border px-4 text-[0.9375rem] transition-colors duration-200",
      active ? "border-ink bg-ink text-white" : "border-rule bg-white text-ink-2 hover:border-ink/40 hover:text-ink",
    );

  return (
    <div>
      <label htmlFor="faq-search" className="sr-only">
        Search the questions
      </label>
      <input
        id="faq-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search, for example: exports, accuracy, cameras"
        className="h-14 w-full max-w-[40rem] border border-ink/25 bg-white px-5 text-[1.0625rem] text-ink placeholder:text-ink-3 focus-visible:border-orange-btn"
      />
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Topics">
        <button type="button" className={chip(topic === null)} aria-pressed={topic === null} onClick={() => setTopic(null)}>
          All topics
        </button>
        {groups.map((g) => (
          <button key={g.id} type="button" className={chip(topic === g.id)} aria-pressed={topic === g.id} onClick={() => setTopic(topic === g.id ? null : g.id)}>
            {g.title}
          </button>
        ))}
      </div>

      <div className="mt-14 space-y-16" aria-live="polite">
        {shown.length === 0 && <p className="text-lg text-ink-2">No question matches that. Try another word, or write to us.</p>}
        {shown.map((g) => (
          <section key={`${g.id}-${query}`} id={`q-${g.id}`} aria-labelledby={`q-${g.id}-title`} className="grid gap-6 lg:grid-cols-12">
            <h2 id={`q-${g.id}-title`} className="font-serif text-[1.75rem] leading-tight font-normal lg:col-span-4">
              {g.title}
            </h2>
            <Accordion items={g.items} className="lg:col-span-8" />
          </section>
        ))}
      </div>
    </div>
  );
}
