import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/paths";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import Image from "next/image";
import { BTN } from "@/components/btn";
import { CATEGORIES, PRODUCTS, ORIGINS } from "@/data/catalog";
import { localizeProduct, localizeOrigin, categoryLabel, formLabel } from "@/data/content.i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "catalog" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/products"),
  };
}

export default async function CatalogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const tnav = await getTranslations("nav");
  const thome = await getTranslations("home");

  // products in category order, numbered like the Pure Matcha Partners range page
  const ordered = CATEGORIES.flatMap((cat) => PRODUCTS.filter((p) => p.category === cat));
  const firstOfCategory = new Map(CATEGORIES.map((cat) => [cat, PRODUCTS.find((p) => p.category === cat)?.slug]));

  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-10 md:pt-20">
          <p className="mono text-[11px] uppercase tracking-widest text-stone/60">— {t("eyebrow")}</p>
          <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <h1 className="display text-5xl leading-[0.95] text-green md:text-7xl">{t("heading")}</h1>
            <div>
              <p className="text-lg leading-relaxed text-stone">{t("intro")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact?need=samples" className={BTN.solid}>
                  {thome("ctaQuote")}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </Link>
                <Link href="/contact" className={`${BTN.solid} !bg-transparent !text-green border border-green/50 hover:!bg-green/5`}>
                  {tnav("requestVolume")}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </Link>
              </div>
            </div>
          </div>
          {/* jump to a family */}
          <nav aria-label={t("eyebrow")} className="mono mt-10 flex flex-wrap gap-2 border-t border-stone/15 pt-5 text-[11px] uppercase tracking-wide">
            {CATEGORIES.map((cat) => {
              const first = firstOfCategory.get(cat);
              if (!first) return null;
              return (
                <a key={cat} href={`#p-${first}`} className="border border-stone/30 px-3 py-1.5 text-stone transition-colors hover:border-green hover:text-green">
                  {categoryLabel(cat, locale)}
                </a>
              );
            })}
          </nav>
        </section>

        <section className="mx-auto max-w-6xl space-y-5 px-6 pb-16">
          {ordered.map((base, i) => {
            const p = localizeProduct(base, locale);
            const countries = [...new Set(base.originSlugs.map((sl) => localizeOrigin(ORIGINS[sl], locale).country))];
            const flip = i % 2 === 1;
            return (
              <Link
                key={p.slug}
                id={`p-${p.slug}`}
                href={`/products/${p.slug}`}
                className="group grid scroll-mt-24 overflow-hidden md:min-h-[380px] md:grid-cols-2"
                style={{ backgroundColor: p.accent }}
              >
                <div className={`relative flex flex-col justify-between gap-8 p-7 md:p-10 ${flip ? "md:order-2" : ""}`}>
                  <span className="mono text-[11px] uppercase tracking-widest text-white/70">
                    {String(i + 1).padStart(2, "0")} · {p.category}
                  </span>
                  <div>
                    <h2 className="display text-5xl leading-[0.9] md:text-7xl" style={{ color: p.tint }}>
                      {p.name}
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-snug text-white/90">{p.tagline}</p>
                    <ul className="mono mt-5 flex flex-wrap gap-2 text-[10px] uppercase tracking-wide">
                      {[p.forms.map((f) => formLabel(f, locale)).join(" & "), countries.join(" · ")].filter(Boolean).map((c) => (
                        <li key={c} className="border px-2.5 py-1" style={{ borderColor: `${p.tint}88`, color: p.tint }}>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="mono inline-flex w-fit items-center gap-3 bg-lime px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-forest transition-colors group-hover:bg-oat">
                    {t("explore")}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
                <div className={`relative min-h-[240px] ${flip ? "md:order-1" : ""}`}>
                  {p.img && (
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </section>

        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <h2 className="display text-4xl text-green md:text-5xl">{t("ctaHeading")}</h2>
            <p className="mt-4 max-w-lg text-stone">{t("ctaBody")}</p>
            <Link href="/contact" className={`${BTN.solid} mt-8`}>
              {t("ctaButton")}
              <span aria-hidden className={BTN.arrow}>→</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
