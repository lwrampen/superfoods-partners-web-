"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Link as LocaleLink } from "@/i18n/navigation";
import { BTN } from "@/components/btn";

/**
 * Immersive product hero: the powder macro fills the screen at full strength, settles in slowly and drifts
 * (parallax) as you scroll, under a giant product name in the product colour. The facts sit in a strip at the
 * bottom of the frame, so the first screen already tells you what it is, where it comes from and how to get it.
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
  facts,
}: {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  accent: string;
  tint: string;
  img?: string;
  labelName: string;
  labelHouse?: boolean;
  labelHref?: string;
  labelColor?: string;
  backLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  facts: { label: string; value: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.15]);

  const pill = "mono inline-flex items-center gap-1 rounded-full border bg-black/25 px-2.5 py-0.5 backdrop-blur-sm text-[10px] uppercase tracking-wide transition-opacity hover:opacity-80";
  const pillEl = labelHref?.startsWith("/") ? (
    <LocaleLink href={labelHref} className={pill} style={{ borderColor: labelColor, color: labelColor }}>
      {labelName}
    </LocaleLink>
  ) : labelHref ? (
    <a href={labelHref} target="_blank" rel="noopener" className={pill} style={{ borderColor: labelColor, color: labelColor }}>
      {labelName} ↗
    </a>
  ) : (
    <LocaleLink href="/company" className={pill} style={{ borderColor: "rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.85)" }}>
      {labelName}
    </LocaleLink>
  );

  return (
    <section ref={ref} className="relative isolate flex min-h-[640px] flex-col overflow-hidden text-white md:h-[calc(100svh-4.5rem)]" style={{ backgroundColor: accent }}>
      {img && (
        <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ y: imgY, scale: imgScale }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: reduce ? 1 : 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={img} alt="" fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      )}
      {/* colour grade: the product colour rises from the bottom and from the left, the photo stays vivid on the right */}
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(to top, ${accent} 0%, ${accent}d9 22%, ${accent}00 62%)` }} />
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(to right, ${accent}b3 0%, ${accent}00 55%)` }} />

      <motion.div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-8 md:pt-10" style={{ opacity: fade }}>
        <div>
          <LocaleLink href="/products" className="mono text-[11px] uppercase tracking-wide text-white/70 transition-colors hover:text-white">
            ← {backLabel}
          </LocaleLink>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <p className="mono text-[11px] uppercase tracking-widest text-white/80">{category}</p>
            {pillEl}
          </div>
        </div>

        <div className="mt-auto pb-7 pt-16 md:pb-9">
          <motion.p
            className="max-w-md text-lg leading-snug text-white md:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            {tagline}
          </motion.p>
          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <LocaleLink href={`/contact?need=samples&product=${slug}`} className={BTN.primary}>
              {ctaPrimary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </LocaleLink>
            <LocaleLink href={`/contact?product=${slug}`} className={BTN.ghost}>
              {ctaSecondary}
              <span aria-hidden className={BTN.arrow}>→</span>
            </LocaleLink>
          </motion.div>
          <motion.h1
            className="display mt-9 text-[clamp(4.2rem,15.5vw,13.5rem)] leading-[0.82] tracking-tight [text-shadow:0_2px_40px_rgba(0,0,0,0.18)]"
            style={{ color: tint, y: nameY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {name}
          </motion.h1>
        </div>
      </motion.div>

      {/* the facts, in the frame */}
      <div className="border-t border-white/25 bg-black/20 backdrop-blur-sm">
        <dl className="mono mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-6 py-5 text-[11px] uppercase tracking-wide md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-white/60">{f.label}</dt>
              <dd className="mt-1 normal-case tracking-normal text-[13px] text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A slow band of what the powder is used for, in the product colours, right under the hero. */
export function ProductMarquee({ items, accent, tint }: { items: string[]; accent: string; tint: string }) {
  if (!items.length) return null;
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-5 md:py-6" style={{ backgroundColor: tint, color: accent }} aria-hidden>
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((a, i) => (
              <span key={`${k}-${i}`} className="display flex items-center whitespace-nowrap text-3xl uppercase md:text-5xl">
                {a}
                <span className="mx-6 text-2xl md:mx-10 md:text-4xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
