"use client";

import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";

export type InsightItem = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  hero?: string;
  heroAlt: string;
  meta: string; // formatted date · reading time
};

// The insights overview: newest post large at the top, a row of category filters, then the rest as picture cards
// (as on the Pure Matcha Partners blog). Server-rendered with everything showing; the filter only hides cards.
export function InsightsList({ items, allLabel }: { items: InsightItem[]; allLabel: string }) {
  const [cat, setCat] = useState<string | null>(null);
  const cats = [...new Set(items.map((i) => i.category))];
  const shown = cat ? items.filter((i) => i.category === cat) : items;
  const [lead, ...rest] = shown;

  const chip = (active: boolean) =>
    `mono border px-3 py-1.5 text-[11px] uppercase tracking-wide transition-colors ${
      active ? "border-green bg-green text-oat" : "border-stone/30 text-stone hover:border-green hover:text-green"
    }`;

  return (
    <>
      <div role="group" className="mb-8 flex flex-wrap gap-2">
        <button type="button" onClick={() => setCat(null)} aria-pressed={cat === null} className={chip(cat === null)}>
          {allLabel}
        </button>
        {cats.map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={chip(cat === c)}>
            {c}
          </button>
        ))}
      </div>

      {lead && (
        <Link href={`/insights/${lead.slug}`} className="group grid overflow-hidden bg-forest text-oat md:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[380px]">
            {lead.hero && <Image src={lead.hero} alt={lead.heroAlt} fill priority sizes="(min-width: 768px) 640px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 md:p-10">
            <span className="mono text-[11px] uppercase tracking-widest text-lime">{lead.category}</span>
            <div>
              <h2 className="display text-4xl leading-[0.98] md:text-5xl">{lead.title}</h2>
              <p className="mt-4 text-oat/80">{lead.dek}</p>
            </div>
            <span className="mono text-[11px] uppercase tracking-wide text-oat/60">{lead.meta}</span>
          </div>
        </Link>
      )}

      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/insights/${p.slug}`} className="group flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
              {p.hero && <Image src={p.hero} alt={p.heroAlt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
            </div>
            <span className="mono mt-4 text-[10px] uppercase tracking-widest text-stone/60">{p.category}</span>
            <h2 className="mt-2 text-xl font-semibold leading-snug text-green">{p.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{p.dek}</p>
            <span className="mono mt-4 text-[10px] uppercase tracking-wide text-stone/50">{p.meta}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
