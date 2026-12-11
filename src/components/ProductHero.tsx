import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { BTN } from "@/components/btn";

/**
 * Product page opening: a calm, readable banner. Product colour on the left with the name, one line about it
 * and the two ways in (sample, contact); the powder photo fills the right and fades into the colour.
 */
export function ProductHero({
  slug,
  name,
  category,
  tagline,
  accent,
  tint,
  img,
  labelName,
  labelHref,
  labelColor = "#8CC541",
  backLabel,
  ctaPrimary,
  ctaSecondary,
}: {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  accent: string;
  tint: string;
  img?: string;
  labelName: string;
  labelHref?: string;
  labelColor?: string;
  backLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
}) {
  const pill = "mono inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wide transition-opacity hover:opacity-80";
  const pillEl = labelHref?.startsWith("/") ? (
    <Link href={labelHref} className={pill} style={{ borderColor: labelColor, color: labelColor }}>
      {labelName}
    </Link>
  ) : labelHref ? (
    <a href={labelHref} target="_blank" rel="noopener" className={pill} style={{ borderColor: labelColor, color: labelColor }}>
      {labelName} ↗
    </a>
  ) : (
    <Link href="/company" className={pill} style={{ borderColor: "rgba(255,255,255,0.4)", color: "rgba(255,255,255,0.85)" }}>
      {labelName}
    </Link>
  );

  return (
    <section className="relative isolate overflow-hidden text-white" style={{ backgroundColor: accent }}>
      {img && (
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full md:w-[58%]">
          <Image src={img} alt="" fill priority sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
          {/* fades into the product colour on the text side; on small screens the whole photo is held back */}
          <div className="absolute inset-0 md:hidden" style={{ backgroundColor: `${accent}cc` }} />
          <div className="absolute inset-0 hidden md:block" style={{ background: `linear-gradient(to right, ${accent} 0%, ${accent}99 22%, ${accent}00 62%)` }} />
        </div>
      )}
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-24">
        <div className="max-w-xl">
          <Link href="/products" className="mono text-[11px] uppercase tracking-wide text-white/75 transition-colors hover:text-white">
            ← {backLabel}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="mono text-[11px] uppercase tracking-widest text-white/85">{category}</p>
            {pillEl}
          </div>
          <h1 className="display mt-4 text-6xl leading-[0.95] md:text-8xl" style={{ color: tint }}>
            {name}
          </h1>
          <p className="mt-5 text-xl leading-snug text-white md:text-2xl">{tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={`/contact?need=samples&product=${slug}`} className={BTN.primary}>
              {ctaPrimary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </Link>
            <Link href={`/contact?product=${slug}`} className={BTN.ghost}>
              {ctaSecondary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
