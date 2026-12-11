import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { VariantSelector } from "@/components/VariantSelector";
import { ProductHero } from "@/components/ProductHero";
import { BTN } from "@/components/btn";
import { OriginPassport } from "@/components/OriginPassport";
import { Reveal } from "@/components/Reveal";
import { SourcingMap } from "@/components/SourcingMap";
import { Link } from "@/i18n/navigation";
import { alternatesFor, localizedUrl } from "@/i18n/paths";
import { PRODUCTS, ORIGINS, LABELS, getProduct, originNote, originLabel } from "@/data/catalog";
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
  const lead = p.gallery?.[0];
  const strip = p.gallery?.slice(1) ?? [];

  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <ProductHero
          slug={p.slug}
          name={p.name}
          category={p.category}
          tagline={p.tagline}
          accent={p.accent}
          tint={p.tint}
          img={p.img}
          labelName={LABELS[p.label].name}
          labelHref={LABELS[p.label].href}
          labelColor={LABELS[p.label].accentOnDark ?? LABELS[p.label].accent}
          backLabel={tnav("products")}
          ctaPrimary={thome("ctaQuote")}
          ctaSecondary={tnav("requestVolume")}
        />

        {/* The facts, right under the opening */}
        {heroFacts.length > 0 && (
          <section className="border-b border-stone/10 bg-oat">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-stone/15 px-0 md:grid-cols-4">
              {heroFacts.map((f) => (
                <div key={f.label} className="bg-oat px-6 py-6">
                  <dt className="mono text-[11px] uppercase tracking-wide text-stone/60">{f.label}</dt>
                  <dd className="mt-2 text-base leading-snug text-green md:text-lg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Intro — split: readable lead + one supporting image */}
        <section className="mx-auto max-w-6xl px-6 pt-12 md:pt-16">
          <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mono text-[11px] uppercase tracking-widest" style={{ color: p.accent }}>
                {t("bulkSupplier", { name: p.name.toLowerCase() })}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-stone md:text-xl">{p.intro ?? p.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <Link
                  href={`/contact?product=${p.slug}`}
                  className={BTN.solid}
                  style={{ backgroundColor: p.accent }}
                >
                  {t("requestQuote")}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </Link>
                <span className="mono text-[11px] uppercase tracking-wide text-stone/50">{t("labReport")}</span>
              </div>
            </div>
            {lead && (
              <div>
                <figure>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sand md:aspect-[5/6]">
                    <Image src={lead.src} alt={lead.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 520px" priority />
                  </div>
                  {lead.caption && (
                    <figcaption className="mono mt-2.5 text-[11px] leading-relaxed text-stone/60">{lead.caption}</figcaption>
                  )}
                </figure>
              </div>
            )}
          </div>
        </section>

        {/* Order + at-a-glance */}
        <section className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <VariantSelector product={p} />
              <p className="mono mt-4 flex items-center gap-2 text-[11px] uppercase text-stone/60">
                <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                {t("everyBatch")}
              </p>
            </div>
            <div>
              <h2 className="display text-xl text-green">{t("atGlance")}</h2>
              <dl className="mono mt-5 divide-y divide-stone/12 border-t border-stone/15 text-sm">
                {[
                  { label: t("leadTime"), value: t("leadValue") },
                  { label: t("incoterms"), value: t("incotermsValue") },
                  ...(p.specs ?? []),
                ].map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-3">
                    <dt className="text-stone/50 uppercase text-[11px]">{s.label}</dt>
                    <dd className="text-right text-green">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.certs.map(toCert).map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="flex h-9 items-center gap-2 rounded-lg border border-stone/12 bg-white px-3"
                  >
                    {c.logo ? (
                      <Image src={c.logo} alt={c.name} width={120} height={40} className="max-h-5 w-auto object-contain" />
                    ) : (
                      <span className="mono text-[10px] uppercase text-stone/70">{c.name}</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Grades — "which grade for what" (products that have grades, e.g. matcha) */}
        {p.gradeNotes?.length ? (
          <section className="border-t border-stone/10">
            <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
              <h2 className="display text-2xl text-green">{t("gradesTitle")}</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {p.gradeNotes.map((g) => (
                  <div key={g.grade} className="rounded-xl border border-stone/15 bg-sand p-6">
                    <p className="mono text-[11px] uppercase tracking-wide" style={{ color: p.accent }}>{g.grade}</p>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{g.use}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Applications */}
        {p.applications?.length ? (
          <section className="border-t border-stone/10">
            <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 className="display text-2xl text-green">{t("applications")}</h2>
                <p className="max-w-md text-sm leading-relaxed text-stone/70">
                  {t("applicationsBody", { name: p.name.toLowerCase() })}
                </p>
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {p.applications.map((a, i) => (
                  <li key={a} className="flex items-center gap-4 rounded-xl border border-stone/15 bg-white px-5 py-5">
                    <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg" style={{ backgroundColor: p.tint, color: p.accent }}>
                      {i + 1}
                    </span>
                    <span className="text-base font-medium leading-snug text-green">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Extra farm / people photography */}
        {strip.length > 0 && (
          <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-16">
            <div className="grid gap-4 sm:grid-cols-2">
              {strip.map((g, i) => (
                <Reveal key={g.src} delay={i * 0.08}>
                  <figure>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-sand">
                      <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 560px" />
                    </div>
                    {g.caption && (
                      <figcaption className="mono mt-2 text-[11px] leading-relaxed text-stone/60">{g.caption}</figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Where this comes from */}
        <section className="border-t border-stone/10 bg-sand">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
              <div className="max-w-md">
                <p className="mono text-[11px] uppercase tracking-widest" style={{ color: p.accent }}>{t("whereFrom")}</p>
                <h2 className="mt-3 display text-2xl leading-tight text-green md:text-3xl">
                  {t("sourcedAtOrigin", { name: p.name.charAt(0) + p.name.slice(1).toLowerCase() })}
                </h2>
                <p className="mt-4 leading-relaxed text-stone">
                  {origins.length > 1
                    ? t("sourceMulti", { name: p.name.toLowerCase(), count: origins.length })
                    : t("sourceSingle", { name: p.name.toLowerCase(), country: origins[0].country })}
                </p>
                <ul className="mono mt-6 flex flex-wrap gap-2">
                  {origins.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/origins/${o.slug}`} className="inline-block rounded-lg border border-stone/20 px-3 py-1.5 text-[11px] uppercase text-stone transition-colors hover:border-green hover:text-green">
                        {originLabel(o)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-stone/12 bg-oat/70 p-3 md:p-5">
                <SourcingMap productSlug={p.slug} />
              </div>
            </div>
          </div>
        </section>

        <OriginPassport origins={origins} notes={passportNotes} accent={p.accent} />

        {/* Internal links */}
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="mono text-[11px] uppercase tracking-wide text-stone/50">{t("originsFor", { name: p.name.toLowerCase() })}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {origins.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/origins/${o.slug}`} className="mono inline-block rounded-lg border border-stone/20 px-3 py-1.5 text-[11px] uppercase text-stone transition-colors hover:border-green hover:text-green">
                      {originLabel(o)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {related.length > 0 && (
              <div>
                <h2 className="mono text-[11px] uppercase tracking-wide text-stone/50">{t("moreCatalogue")}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/products/${r.slug}`} className="mono inline-block rounded-lg border border-stone/20 px-3 py-1.5 text-[11px] uppercase text-stone transition-colors hover:border-green hover:text-green">
                        {r.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/products" className="mono mt-4 inline-block text-[11px] uppercase tracking-wide text-green">{t("viewCatalogue")}</Link>
              </div>
            )}
            <div className="md:col-span-2">
              <Link
                href={blend ? `/blending/${blend.slug}` : "/blending"}
                className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone/15 bg-sand px-5 py-4 transition-colors hover:border-green"
              >
                <span>
                  <span className="mono block text-[10px] uppercase tracking-widest text-stone/50">{tb("pdpEyebrow")}</span>
                  <span className="mt-1 block text-sm text-green">
                    {blend ? tb("pdpBlend", { blend: tb(`blends.${blend.slug}.name`) }) : tb("pdpHub")}
                  </span>
                </span>
                <span className="mono text-[11px] uppercase tracking-wide text-green">{tb("pdpCta")} →</span>
              </Link>
            </div>
            {recipes.length > 0 && (
              <div className="md:col-span-2">
                <h2 className="mono text-[11px] uppercase tracking-wide text-stone/50">{t("recipesFor", { name: p.name.toLowerCase() })}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {recipes.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/recipes/${r.slug}`} className="inline-block rounded-lg border border-stone/20 px-3 py-1.5 text-sm text-stone transition-colors hover:border-green hover:text-green">
                        {recipeCopy(r, locale).title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {guides.length > 0 && (
              <div className="md:col-span-2">
                <h2 className="mono text-[11px] uppercase tracking-wide text-stone/50">{t("guidesFor", { name: p.name.toLowerCase() })}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/insights/${g.slug}`} className="inline-block rounded-lg border border-stone/20 px-3 py-1.5 text-sm text-stone transition-colors hover:border-green hover:text-green">
                        {pick(g.title, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="border-t border-stone/10 bg-sand">
            <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
              <h2 className="display text-2xl text-green md:text-3xl">{t("faqHeading", { name: p.name.toLowerCase() })}</h2>
              <dl className="mt-8 divide-y divide-stone/15">
                {faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <dt className="font-medium text-green">{f.q}</dt>
                    <dd className="mt-2 leading-relaxed text-stone">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Closing call to action, in the product colour */}
        <section style={{ backgroundColor: p.accent }}>
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center md:py-16">
            <div>
              <h2 className="display text-4xl leading-tight md:text-5xl" style={{ color: p.tint }}>
                {p.name}
              </h2>
              <p className="mt-3 max-w-md text-lg text-white/90">{t("labReport")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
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
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
