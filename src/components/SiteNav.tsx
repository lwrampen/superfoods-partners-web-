import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MobileMenu } from "@/components/MobileMenu";
import { ProductsMenu } from "@/components/ProductsMenu";
import { ServicesMenu, type ServicesCopy } from "@/components/ServicesMenu";
import { BLENDS, BLEND_MOQ_KG } from "@/data/blends";
import { LangSwitch } from "@/components/LangSwitch";
import { PRODUCTS, ORIGIN_LIST } from "@/data/catalog";
import { localizeProduct } from "@/data/content.i18n";

// Products + Origins now live inside the Products mega-menu, so the flat nav
// carries only the remaining top-level destinations.
const NAV = [
  { key: "verification", href: "/verification" },
  { key: "insights", href: "/insights" },
  { key: "company", href: "/company" },
] as const;

// Client portal (Shopify) shared with Pure Matcha Partners
const SHOP_URL = "https://shop.purematchapartners.com";

export function SiteNav() {
  const t = useTranslations("nav");
  const tc = useTranslations("catalog");
  const locale = useLocale();
  const links = NAV.map((l) => ({ label: t(l.key), href: l.href }));
  const tb = useTranslations("blending");
  const services: ServicesCopy = {
    label: t("services"),
    blending: {
      title: t("servicesBlending"),
      desc: t("servicesBlendingDesc", { kg: BLEND_MOQ_KG }),
      href: "/blending",
      items: BLENDS.map((b) => ({ name: tb(`blends.${b.slug}.name`), href: `/blending/${b.slug}` })),
      more: t("servicesBlendingMore"),
    },
    packaging: { title: t("servicesPackaging"), desc: t("servicesPackagingDesc"), href: "/packaging", more: t("servicesPackagingMore") },
  };

  // Slim, serialisable data for the (client) menus — the full catalogue never
  // reaches the client bundle.
  const productItems = PRODUCTS.map((p) => {
    const lp = localizeProduct(p, locale);
    return { slug: p.slug, name: lp.name, tagline: lp.tagline, accent: p.accent, tint: p.tint };
  });
  const menuCopy = {
    byOrigin: t("byOrigin"),
    allOrigins: t("allOrigins"),
    allProducts: t("allProducts"),
    productsNote: tc("lines", { count: PRODUCTS.length }),
    originsNote: t("originsNote", {
      origins: ORIGIN_LIST.length,
      countries: new Set(ORIGIN_LIST.map((o) => o.country)).size,
    }),
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone/15 bg-oat/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label={t("home")}>
          <Image src="/logos/sfp-lockup-dark.svg" alt="Superfoods Partners" width={109} height={40} priority />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <ProductsMenu label={t("products")} items={productItems} copy={menuCopy} />
          <ServicesMenu copy={services} />
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-stone transition-colors hover:text-green">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <LangSwitch className="hidden sm:flex" />
          <a href={SHOP_URL} className="hidden items-center gap-1.5 text-sm text-stone transition-colors hover:text-green md:inline-flex">
            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="5.5" r="2.75" />
              <path d="M2.75 14c.6-2.6 2.7-4.25 5.25-4.25s4.65 1.65 5.25 4.25" strokeLinecap="round" />
            </svg>
            {t("login")}
          </a>
          <Link href="/contact" className="mono hidden h-9 items-center bg-forest px-4 text-[12px] font-medium uppercase tracking-[0.16em] text-oat transition-colors hover:bg-forest/85 md:inline-flex">
            {t("requestVolume")}
          </Link>
          <MobileMenu
            links={links}
            cta={t("requestVolume")}
            login={{ href: SHOP_URL, label: t("login") }}
            productsLabel={t("products")}
            originsLabel={t("origins")}
            productItems={productItems}
            copy={menuCopy}
            services={services}
          />
        </div>
      </nav>
    </header>
  );
}
