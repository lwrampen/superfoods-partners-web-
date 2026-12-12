import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/paths";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { InsightsList, type InsightItem } from "@/components/InsightsList";
import { POSTS, pick } from "@/data/insights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "insights" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/insights"),
  };
}

export default async function InsightsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("insights");
  const df = new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" });
  const posts = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  const items: InsightItem[] = posts.map((p) => ({
    slug: p.slug,
    title: pick(p.title, locale),
    dek: pick(p.dek, locale),
    category: pick(p.category, locale),
    hero: p.hero,
    heroAlt: pick(p.heroAlt, locale),
    meta: `${df.format(new Date(p.date))} · ${t("readTime", { mins: p.readingMins })}`,
  }));

  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-10 md:pt-20">
          <p className="mono text-[11px] uppercase tracking-widest text-stone/60">— {t("eyebrow")}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <h1 className="display text-5xl leading-[0.95] text-green md:text-7xl">{t("heading")}</h1>
            <p className="text-lg leading-relaxed text-stone">{t("intro")}</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <InsightsList items={items} allLabel={t("all")} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
