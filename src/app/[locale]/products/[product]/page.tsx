import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { VariantSelector } from "@/components/VariantSelector";
import { CountryShapes } from "@/components/CountryShapes";
import { BTN } from "@/components/btn";
import { OriginPassport } from "@/components/OriginPassport";
import { Link } from "@/i18n/navigation";
import { alternatesFor, localizedUrl } from "@/i18n/paths";
import { PRODUCTS, ORIGINS, LABELS, getProduct, originNote, originLabel, formsForOrigin } from "@/data/catalog";
import { toCert } from "@/data/trust";
import { localizeProduct, localizeOrigin, localizedBlurb, formLabel } from "@/data/content.i18n";
import { POSTS, pick } from "@/data/insights";
import { recipesFor, recipeCopy } from "@/data/recipes";
import { blendForProduct } from "@/data/blends";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; product: string }>;
}): Promise<Metadata> {
  const { locale, product } = await params;
  const base = getProduct(product);
  if (!base) return {};
  const p = localizeProduct(base, locale);
  const baseOrigin = ORIGINS[p.originSlugs[0]];
  const origin = localizeOrigin(baseOrigin, locale);
  // Country-level origins (name == country in the base data, e.g. Philippines,
  // China) collapse to just the localized country, so the title reads
  // "Philippines" / "Chine" — never "Philippines, Philippines" or "China, Chine".
  const place = baseOrigin.name === baseOrigin.country ? origin.country : `${origin.name}, ${origin.country}`;
  const t = await getTranslations({ locale, namespace: "pdp" });
  // Hand-written meta for products whose head term isn't "<NAME> wholesale"
  // (e.g. "ube powder", "Ube-Pulver"); everything else uses the template.
  const override = `metaOverride.${p.slug}`;
  return {
    title: t.has(`${override}.title`) ? t(`${override}.title`) : t("metaTitle", { name: p.name, place }),
    description: t.has(`${override}.description`)
      ? t(`${override}.description`)
      : t("metaDescription", { name: p.name, place }),
    alternates: alternatesFor(locale, `/products/${p.slug}`),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; product: string }>;
}) {
  const { locale, product } = await params;
  setRequestLocale(locale);
  const base = getProduct(product);
  if (!base) notFound();
  const p = localizeProduct(base, locale);
  const t = await getTranslations("pdp");
  const tf = await getTranslations("faq");
  const tnav = await getTranslations("nav");
  const thome = await getTranslations("home");
  const tcert = await getTranslations("certifications");
  const and = ` ${t("andWord")} `;

  const origins = p.originSlugs.map((s) => localizeOrigin(ORIGINS[s], locale));
  const passportNotes = Object.fromEntries(
    origins.map((o) => [o.slug, localizedBlurb(o.slug, locale, originNote(p.slug, o.slug))]),
  );
  // Insight guides about this product — links the PDP into its topic cluster.
  // Not for PMP products: matcha/hojicha guidance lives with Pure Matcha Partners.
  const guides = base.label !== "pmp" ? POSTS.filter((x) => x.relatedProducts?.includes(base.slug)) : [];
  const recipes = base.label !== "pmp" ? recipesFor(base.slug) : [];
  // Blending service: point the ingredient at the blend built on it (or the hub).
  const blend = blendForProduct(base.slug);
  const tb = await getTranslations("blending");
  const sameCat = PRODUCTS.filter((x) => x.category === base.category && x.slug !== p.slug);
  const related = (sameCat.length ? sameCat : PRODUCTS.filter((x) => x.slug !== p.slug)).slice(0, 4);

  // FAQ built from the message catalog so it is fully localized.
  const nameLc = p.name.toLowerCase();
  const certs = p.certs.join(", ");
  const countries =
    [...new Set(origins.map((o) => o.country).filter(Boolean))].join(and) || tf("vettedOrigins");
  const faqs: { q: string; a: string }[] = [
    { q: tf("moqQ", { name: nameLc }), a: tf("moqA", { name: nameLc }) },
    { q: tf("certsQ", { name: nameLc }), a: tf("certsA", { name: nameLc, certs }) },
    { q: tf("sourceQ", { name: nameLc }), a: tf("sourceA", { name: nameLc, countries }) },
    { q: tf("plQ", { name: nameLc }), a: tf("plA", { name: nameLc }) },
    { q: tf("shipQ", { name: nameLc }), a: tf("shipA", { name: nameLc }) },
  ];
  if (p.grades?.length) {
    faqs.push({
      q: tf("gradesQ", { name: nameLc }),
      a: tf("gradesA", {
        name: p.name,
        grades: p.grades.join(", ").toLowerCase(),
        forms: p.forms.map((f) => formLabel(f, locale)).join(and).toLowerCase(),
      }),
    });
  } else if (p.forms.includes("Organic")) {
    faqs.push({ q: tf("organicQ", { name: nameLc }), a: tf("organicA", { name: nameLc }) });
  }
  // Ube buyers often need taro or a blend instead; we match the material to the application.
  if (base.slug === "ube") faqs.push({ q: tf("ubeRangeQ"), a: tf("ubeRangeA") });

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("crumbHome"), item: localizedUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: t("crumbCatalogue"), item: localizedUrl(locale, "/products") },
      { "@type": "ListItem", position: 3, name: p.name, item: localizedUrl(locale, `/products/${p.slug}`) },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  // Product schema — B2B/quote-based, so no price Offer (avoids invalid
  // merchant-listing markup); brand, category and origins carry the signal.
  // Brand is the specialist label the product is sold under (e.g. Pure Ube Partners).
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    category: p.category,
    image: `https://www.superfoodspartners.com${p.img}`,
    url: localizedUrl(locale, `/products/${p.slug}`),
    brand: { "@type": "Brand", name: LABELS[base.label].name },
    countryOfOrigin: [...new Set(origins.map((o) => o.country).filter(Boolean))],
    additionalProperty: [
      { "@type": "PropertyValue", name: "Certifications", value: certs },
    ],
  };
  const jsonLd = [breadcrumb, productLd, faqLd];

  // grades · origin · packaging · documentation (spec order is fixed in the catalogue); fewer specs → first four
  const specs = p.specs ?? [];
  const heroFacts = specs.length >= 6 ? specs.slice(2, 6) : specs.slice(0, 4);
  // origins grouped by country, for the country cards
  const countryGroups = [...new Set(origins.map((o) => o.country))].map((country) => {
    const os = origins.filter((o) => o.country === country);
    const baseCountry = ORIGINS[p.originSlugs[origins.findIndex((o) => o.country === country)]].country;
    const forms = [...new Set(os.flatMap((o) => formsForOrigin(base, o.slug)))];
    return { country, baseCountry, origins: os, forms: forms.map((f) => formLabel(f, locale)) };
  });
  const lead = p.gallery?.[0];
  const strip = p.gallery?.slice(1) ?? [];

  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* ---- Whole page in the product colour, as on Pure Matcha Partners ---- */}
        <div style={{ backgroundColor: p.accent }} className="text-white">
          {/* Opening */}
          <section className="relative overflow-hidden">
            <div className="mx-auto max-w-6xl px-6 pb-12 pt-10 md:pb-16">
              <div className="flex items-start justify-between gap-6">
                <Link href="/products" className="mono text-[11px] uppercase tracking-widest text-white/70 transition-colors hover:text-white">
                  — {tnav("products")}
                </Link>
                {LABELS[p.label].href?.startsWith("/") ? (
                  <Link href={LABELS[p.label].href!} className="mono text-[11px] uppercase tracking-widest text-white/70 transition-colors hover:text-white">
                    {LABELS[p.label].name}
                  </Link>
                ) : LABELS[p.label].href ? (
                  <a href={LABELS[p.label].href} target="_blank" rel="noopener" className="mono text-[11px] uppercase tracking-widest text-white/70 transition-colors hover:text-white">
                    {LABELS[p.label].name} ↗
                  </a>
                ) : (
                  <span className="mono text-[11px] uppercase tracking-widest text-white/70">{LABELS[p.label].name}</span>
                )}
              </div>
              <div className="relative mt-10">
                <CountryShapes
                  names={[...new Set(base.originSlugs.map((sl) => ORIGINS[sl].country))]}
                  className="pointer-events-none absolute -top-6 right-0 hidden h-[110%] max-h-[420px] w-[44%] text-white/15 md:block"
                  // silhouette in a lighter shade of the product colour
                />
                <h1 className="display relative max-w-4xl text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.88]" style={{ color: p.tint }}>
                  {p.name}
                </h1>
                <p className="relative mt-8 max-w-xl text-lg leading-relaxed md:text-xl" style={{ color: p.tint }}>
                  {p.description}
                </p>
                {base.slug === "ube" && (
                  <p className="relative mt-4">
                    <Link href="/insights/what-is-ube-powder" className="mono text-[12px] uppercase tracking-widest underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white" style={{ color: p.tint }}>
                      {t("ubeHubLink")} →
                    </Link>
                  </p>
                )}
                <ul className="mono relative mt-7 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide">
                  {[
                    p.forms.map((f) => formLabel(f, locale)).join(" & "),
                    [...new Set(origins.map((o) => o.country))].join(" · "),
                  ]
                    .filter(Boolean)
                    .map((c) => (
                      <li key={c} className="border px-3 py-1.5" style={{ borderColor: `${p.tint}88`, color: p.tint }}>
                        {c}
                      </li>
                    ))}
                </ul>
                <div className="relative mt-9 flex flex-wrap gap-3">
                  <Link href={`/contact?need=samples&product=${p.slug}`} className={BTN.primary}>
                    {thome("ctaQuote")}
                    <span aria-hidden className={BTN.arrow}>→</span>
                  </Link>
                  <Link href={`/contact?product=${p.slug}`} className={BTN.ghost}>
                    {tnav("requestVolume")}
                    <span aria-hidden className={BTN.arrow}>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Photo band */}
          {p.img && (
            <section className="mx-auto max-w-6xl px-6">
              <div className="relative aspect-[16/6] w-full overflow-hidden">
                <Image src={p.img} alt={p.name} fill priority sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover" />
              </div>
            </section>
          )}

          {/* Spec sheet */}
          <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <div className="p-6 text-green md:p-10" style={{ backgroundColor: `color-mix(in srgb, ${p.tint} 30%, #ffffff)` }}>
              <p className="mono text-[11px] uppercase tracking-widest text-stone/70">— {t("atGlance")}</p>
              <div className="mt-6 grid gap-12 md:grid-cols-2">
                <div>
                  <dl className="mono border-t border-stone/25 text-sm">
                    {[
                      { label: t("leadTime"), value: t("leadValue") },
                      { label: t("incoterms"), value: t("incotermsValue") },
                      ...(p.specs ?? []),
                    ].map((s) => (
                      <div key={s.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-stone/20 py-3">
                        <dt className="text-[11px] uppercase text-stone/70">{s.label}</dt>
                        <dd className="text-green">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {p.applications?.length ? (
                    <div className="mt-10">
                      <h2 className="display text-2xl">{t("applications")}</h2>
                      <ul className="mt-4 border-t border-stone/25 text-sm">
                        {p.applications.map((a) => (
                          <li key={a} className="flex items-center justify-between gap-4 border-b border-stone/20 py-3">
                            <span>{a}</span>
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: p.accent }} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
                <div>
                  <VariantSelector product={p} />
                  <p className="mono mt-4 flex items-center gap-2 text-[11px] uppercase text-stone/70">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                    {t("everyBatch")}
                  </p>
                  {p.grades?.length ? (
                    <div className="mt-10">
                      <h2 className="display text-2xl">{t("gradesTitle")}</h2>
                      <ul className="mono mt-4 flex flex-wrap gap-2 text-[11px] uppercase">
                        {p.grades.map((g) => (
                          <li key={g} className="border border-stone/30 px-3 py-1.5">{g}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          {/* Where it comes from */}
          <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
            <div className="grid gap-6 border-t border-white/20 pt-12 md:grid-cols-[1fr_1.1fr] md:gap-12">
              <div>
                <p className="mono text-[11px] uppercase tracking-widest text-white/70">— {t("whereFrom")}</p>
                <h2 className="display mt-4 text-5xl leading-[0.95] md:text-6xl" style={{ color: p.tint }}>
                  {t("sourcedAtOrigin", { name: p.name.charAt(0) + p.name.slice(1).toLowerCase() })}
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-white/85 md:pt-8">
                {origins.length > 1
                  ? t("sourceMulti", { name: p.name.toLowerCase(), count: origins.length })
                  : t("sourceSingle", { name: p.name.toLowerCase(), country: origins[0].country })}
              </p>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {countryGroups.map((g) => (
                <li key={g.country} className="relative overflow-hidden p-6 text-green md:p-8" style={{ backgroundColor: `color-mix(in srgb, ${p.tint} 30%, #ffffff)` }}>
                  <CountryShapes names={[g.baseCountry]} className="pointer-events-none absolute -right-4 top-4 h-[85%] w-[45%] opacity-25" />
                  <h3 className="display relative text-4xl">{g.country}</h3>
                  <ul className="mono relative mt-4 flex flex-wrap gap-2 text-[11px] uppercase">
                    {g.forms.map((f) => (
                      <li key={f} className="border border-green/40 px-2 py-1">{f}</li>
                    ))}
                  </ul>
                  <ul className="mono relative mt-5 flex flex-wrap gap-2">
                    {g.origins.map((o) => (
                      <li key={o.slug}>
                        <Link href={`/origins/${o.slug}`} className="inline-block border border-stone/30 px-2.5 py-1 text-[11px] uppercase text-stone transition-colors hover:border-green hover:text-green">
                          {originLabel(o)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          {/* Passport: the detail per origin, on a light panel */}
          <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
            <div className="bg-oat text-stone">
              <OriginPassport origins={origins} notes={passportNotes} accent={p.accent} />
            </div>
          </section>

          {/* Certified & lab-tested */}
          <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
            <div className="grid gap-6 border-t border-white/20 pt-12 md:grid-cols-[1fr_1.1fr] md:gap-12">
              <h2 className="display text-5xl leading-[0.95] md:text-6xl" style={{ color: p.tint }}>
                {tcert("title")}
              </h2>
              <div>
                <p className="text-lg leading-relaxed text-white/85">{t("everyBatch")}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.certs.map(toCert).map((c) => (
                    <span key={c.name} title={c.name} className="flex h-10 items-center gap-2 bg-oat px-3">
                      {c.logo ? (
                        <Image src={c.logo} alt={c.name} width={120} height={40} className="max-h-6 w-auto object-contain" />
                      ) : (
                        <span className="mono text-[11px] uppercase text-stone/70">{c.name}</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Guides and recipes */}
          {(guides.length > 0 || recipes.length > 0) && (
            <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
              <div className="border-t border-white/20 pt-12">
                {guides.length > 0 && (
                  <>
                    <h2 className="display text-4xl md:text-5xl" style={{ color: p.tint }}>
                      {t("guidesFor", { name: p.name })}
                    </h2>
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {guides.map((g) => (
                        <li key={g.slug}>
                          <Link href={`/insights/${g.slug}`} className="group block">
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/20">
                              {g.hero && <Image src={g.hero} alt="" fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
                            </div>
                            <h3 className="mt-4 text-lg font-medium leading-snug text-white">{pick(g.title, locale)}</h3>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {recipes.length > 0 && (
                  <div className={guides.length > 0 ? "mt-12" : ""}>
                    <h2 className="mono text-[11px] uppercase tracking-widest text-white/70">— {t("recipesFor", { name: p.name.toLowerCase() })}</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {recipes.map((r) => (
                        <li key={r.slug}>
                          <Link href={`/recipes/${r.slug}`} className="inline-block border border-white/35 px-3 py-1.5 text-sm text-white transition-colors hover:bg-white/10">
                            {recipeCopy(r, locale).title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* FAQ */}
          {faqs.length > 0 && (
            <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
              <div className="grid gap-8 border-t border-white/20 pt-12 md:grid-cols-[1fr_1.6fr] md:gap-12">
                <h2 className="display text-4xl leading-[0.98] md:text-5xl" style={{ color: p.tint }}>
                  {t("faqHeading", { name: p.name.toLowerCase() })}
                </h2>
                <dl className="divide-y divide-white/20 border-y border-white/20">
                  {faqs.map((f) => (
                    <div key={f.q} className="py-5">
                      <dt className="text-lg font-medium text-white">{f.q}</dt>
                      <dd className="mt-2 leading-relaxed text-white/80">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}

          {/* Taste it first */}
          <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
            <div className="flex flex-col items-start justify-between gap-8 p-8 text-green md:flex-row md:items-center md:p-12" style={{ backgroundColor: `color-mix(in srgb, ${p.tint} 30%, #ffffff)` }}>
              <div>
                <h2 className="display text-4xl md:text-6xl">{thome("ctaQuote")}</h2>
                <p className="mt-3 max-w-md text-stone">{t("labReport")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/contact?need=samples&product=${p.slug}`} className={BTN.solid} style={{ backgroundColor: p.accent }}>
                  {thome("ctaQuote")}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </Link>
                <Link href={`/contact?product=${p.slug}`} className={`${BTN.solid} !bg-transparent !text-green border border-green/50 hover:!bg-green/5`}>
                  {tnav("requestVolume")}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* The range */}
        <section className="bg-oat">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="mono text-[11px] uppercase tracking-widest text-stone/70">— {t("moreCatalogue")}</h2>
              <Link href="/products" className="mono text-[11px] uppercase tracking-wide text-green">{t("viewCatalogue")}</Link>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/products/${r.slug}`} className="group flex aspect-[4/3] flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-1" style={{ backgroundColor: r.accent, color: r.tint }}>
                    <span className="display text-2xl leading-tight md:text-3xl">{r.name}</span>
                    <span className="mono flex items-center justify-between text-[11px] uppercase tracking-wide">
                      {[...new Set(r.originSlugs.map((sl) => ORIGINS[sl].country))].join(" · ")}
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={blend ? `/blending/${blend.slug}` : "/blending"}
              className="group mt-8 flex flex-wrap items-center justify-between gap-3 border border-stone/20 px-5 py-4 transition-colors hover:border-green"
            >
              <span>
                <span className="mono block text-[11px] uppercase tracking-widest text-stone/60">{tb("pdpEyebrow")}</span>
                <span className="mt-1 block text-sm text-green">
                  {blend ? tb("pdpBlend", { blend: tb(`blends.${blend.slug}.name`) }) : tb("pdpHub")}
                </span>
              </span>
              <span className="mono text-[11px] uppercase tracking-wide text-green">{tb("pdpCta")} →</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
