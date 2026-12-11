"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Link as LocaleLink } from "@/i18n/navigation";
import { BTN } from "@/components/btn";

export function ProductHero({
  slug,
  name,
  category,
  tagline,
  accent,
  tint,
  img,
  labelName,
  labelHouse,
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
  labelHouse: boolean;
  labelHref?: string;
  labelColor?: string;
  backLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
}) {
  const pill = "mono inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wide transition-opacity hover:opacity-80";
  return (
    <section className="relative isolate overflow-hidden" style={{ backgroundColor: accent }}>
      {/* soft light from the photo side so the flat colour has some depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(60% 80% at 85% 40%, ${tint}22, transparent 70%)` }} />
      <div className={`relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:py-20 ${img ? "md:grid-cols-[1.05fr_0.95fr] md:gap-14" : ""}`}>
        <div>
          <LocaleLink href="/products" className="mono text-[11px] uppercase tracking-wide text-white/60 transition-colors hover:text-white">
            ← {backLabel}
          </LocaleLink>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="mono text-[11px] uppercase tracking-widest text-white/70">{category}</p>
            {labelHref?.startsWith("/") ? (
              <LocaleLink href={labelHref} className={pill} style={{ borderColor: labelColor, color: labelColor }}>
                {labelName}
              </LocaleLink>
            ) : labelHref ? (
              <a href={labelHref} target="_blank" rel="noopener" className={pill} style={{ borderColor: labelColor, color: labelColor }}>
                {labelName} ↗
              </a>
            ) : (
              <LocaleLink href="/company" className={pill} style={{ borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.8)" }}>
                {labelName}
              </LocaleLink>
            )}
          </div>
          <motion.h1
            className="mt-3 display text-6xl leading-[0.95] md:text-8xl"
            style={{ color: tint }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {name}
          </motion.h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LocaleLink href={`/contact?need=samples&product=${slug}`} className={BTN.primary}>
              {ctaPrimary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </LocaleLink>
            <LocaleLink href={`/contact?product=${slug}`} className={BTN.ghost}>
              {ctaSecondary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </LocaleLink>
          </div>
        </div>
        {img && (
          <motion.div
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] md:aspect-[4/5]"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <Image src={img} alt={name} fill priority sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
