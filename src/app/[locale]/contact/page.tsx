import { NewsletterSignup } from "@/components/NewsletterSignup";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor } from "@/i18n/paths";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { RfqForm } from "@/components/RfqForm";
import { OriginPhoto } from "@/components/OriginPhoto";
import { CERTIFICATIONS } from "@/data/trust";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tr = await getTranslations("rfq");
  const tc = await getTranslations("certifications");
  const steps = [t("specMoq"), t("specLead"), t("specIncoterms"), t("specReply")];

  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-14 pb-20 md:grid-cols-[0.9fr_1.1fr] md:pt-20">
          <div>
            <p className="mono text-[11px] uppercase tracking-widest text-stone/60">— {t("eyebrowSub")}</p>
            <h1 className="display mt-5 text-[clamp(3rem,5.6vw,5rem)] leading-[0.95] text-green">{t("heading")}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-stone">{t("intro")}</p>

            <ol className="mt-10 border-t border-stone/15">
              {steps.map((line, i) => (
                <li key={line} className="flex items-baseline gap-4 border-b border-stone/15 py-4">
                  <span className="mono grid h-7 w-7 shrink-0 place-items-center rounded-full border border-stone/25 text-[11px] text-stone">{i + 1}</span>
                  <span className="text-[15px] leading-snug text-green">{line}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <NewsletterSignup variant="card" source="contact" />
            </div>

            <OriginPhoto
              src="/photos/grower-picker.jpg"
              alt="Growers in the shade-grown gardens"
              caption={t("photoCaption")}
              className="mt-10 hidden aspect-[5/4] w-full md:block"
              sizes="(min-width: 768px) 40vw, 100vw"
            />

            <div className="mt-10 hidden md:block">
              <p className="mono text-[11px] uppercase tracking-widest text-stone/60">{tc("title")}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {CERTIFICATIONS.filter((c) => c.logo).map((c) => (
                  <span key={c.name} title={c.name} className="flex h-14 w-14 items-center justify-center rounded-lg border border-stone/15 bg-white p-2">
                    <Image src={c.logo!} alt={c.name} width={80} height={80} className="max-h-9 w-auto object-contain" />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <Suspense fallback={<div className="rounded-xl border border-stone/15 bg-sand p-8 text-stone">{tr("loading")}</div>}>
            <RfqForm />
          </Suspense>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
