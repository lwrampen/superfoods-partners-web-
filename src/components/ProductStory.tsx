"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Link as LocaleLink } from "@/i18n/navigation";
import { BTN } from "@/components/btn";

/** Fades a layer along the scroll progress (inputs 0..1, outputs = opacity), rising a little as it appears. */
function Fade({
  progress,
  inputs,
  outputs,
  rise = 0,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  inputs: number[];
  outputs: number[];
  rise?: number;
  className?: string;
  children: ReactNode;
}) {
  // keyframes must span the whole 0..1 range, otherwise the browser fills the gap with the element's own value
  const ins = [...inputs];
  const outs = [...outputs];
  if (ins[0] > 0) { ins.unshift(0); outs.unshift(outs[0]); }
  if (ins[ins.length - 1] < 1) { ins.push(1); outs.push(outs[outs.length - 1]); }
  const opacity = useTransform(progress, ins, outs);
  const y = useTransform(opacity, [0, 1], [rise, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function Dot({ progress, i, n }: { progress: MotionValue<number>; i: number; n: number }) {
  const a = i / n;
  const b = (i + 1) / n;
  const opacity = useTransform(progress, [Math.max(0, a - 0.05), a, Math.min(1, b - 0.02), Math.min(1, b + 0.03)], [0.35, 1, 1, 0.35]);
  return (
    <motion.span style={{ opacity }} className="mono text-[11px] tracking-widest text-white">
      {String(i + 1).padStart(2, "0")}
    </motion.span>
  );
}

export type StoryCopy = {
  back: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stepOrigin: string;
  stepPowder: string;
  stepUse: string;
  sourced: string;
  originLine: string;
  description: string;
};

/**
 * Product page as a scroll story. One pinned, full-screen stage; as you scroll it moves from the garden to the
 * batch to the powder to what it is used for. The photo changes, the product colour deepens and each step brings
 * one short block of facts. Four steps, one screen each. Under reduced motion it stays on the first frame.
 */
export function ProductStory({
  slug,
  name,
  category,
  tagline,
  accent,
  tint,
  photos,
  labelName,
  labelHref,
  labelColor = "#8CC541",
  copy,
  facts,
  applications,
}: {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  accent: string;
  tint: string;
  photos: { origin: string; batch: string; powder: string };
  labelName: string;
  labelHref?: string;
  labelColor?: string;
  copy: StoryCopy;
  facts: { label: string; value: string }[];
  applications: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const still = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = reduce ? still : scrollYProgress;

  const zoom = useTransform(p, [0, 1], [1, 1.14]);
  const deepen = useTransform(p, [0.45, 0.8], [0, 0.82]);
  const nameScale = useTransform(p, [0, 0.22], [1, 0.9]);

  const pill = "mono inline-flex items-center gap-1 rounded-full border bg-black/25 px-2.5 py-0.5 text-[10px] uppercase tracking-wide backdrop-blur-sm transition-opacity hover:opacity-80";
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
    <section ref={ref} className={`relative ${reduce ? "" : "h-[430vh]"}`} style={{ backgroundColor: accent }}>
      <div className="sticky top-[68px] h-[calc(100svh-68px)] min-h-[560px] overflow-hidden text-white">
        {/* photography: garden → batch → powder, cross-fading, drifting slowly */}
        <motion.div aria-hidden className="absolute inset-0" style={{ scale: zoom }}>
          <Fade progress={p} inputs={[0, 0.2, 0.3]} outputs={[1, 1, 0]} className="absolute inset-0">
            <Image src={photos.origin} alt="" fill priority sizes="100vw" className="object-cover" />
          </Fade>
          <Fade progress={p} inputs={[0.2, 0.3, 0.45, 0.55]} outputs={[0, 1, 1, 0]} className="absolute inset-0">
            <Image src={photos.batch} alt="" fill sizes="100vw" className="object-cover" />
          </Fade>
          <Fade progress={p} inputs={[0.45, 0.55, 1]} outputs={[0, 1, 1]} className="absolute inset-0">
            <Image src={photos.powder} alt="" fill sizes="100vw" className="object-cover" />
          </Fade>
        </motion.div>
        {/* colour grade: product colour from the bottom and the left; deeper in the last step */}
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(to top, ${accent} 0%, ${accent}cc 24%, ${accent}00 64%)` }} />
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(to right, ${accent}b3 0%, ${accent}00 60%)` }} />
        <motion.div aria-hidden className="absolute inset-0" style={{ backgroundColor: accent, opacity: deepen }} />

        <div className="relative mx-auto flex h-full max-w-6xl flex-col px-6 pb-8 pt-8 md:pb-10 md:pt-10">
          {/* always there: way back, what it is */}
          <div>
            <LocaleLink href="/products" className="mono text-[11px] uppercase tracking-wide text-white/75 transition-colors hover:text-white">
              ← {copy.back}
            </LocaleLink>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="mono text-[11px] uppercase tracking-widest text-white/85">{category}</p>
              {pillEl}
            </div>
          </div>

          {/* step rail */}
          <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex">
            {[0, 1, 2, 3].map((i) => (
              <Dot key={i} progress={p} i={i} n={4} />
            ))}
          </div>

          <div className="relative mt-auto">
            {/* 01 — the opening frame */}
            <Fade progress={p} inputs={[0, 0.17, 0.25]} outputs={[1, 1, 0]} rise={40} className="absolute inset-x-0 bottom-0">
              <p className="max-w-md text-lg leading-snug text-white md:text-xl">{tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <LocaleLink href={`/contact?need=samples&product=${slug}`} className={BTN.primary}>
                  {copy.ctaPrimary}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </LocaleLink>
                <LocaleLink href={`/contact?product=${slug}`} className={BTN.ghost}>
                  {copy.ctaSecondary}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </LocaleLink>
              </div>
              <motion.h1
                className="display mt-9 origin-bottom-left text-[clamp(4.2rem,15.5vw,13.5rem)] leading-[0.82] tracking-tight [text-shadow:0_2px_40px_rgba(0,0,0,0.18)]"
                style={{ color: tint, scale: nameScale }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {name}
              </motion.h1>
            </Fade>

            {/* 02 — origin */}
            <Fade progress={p} inputs={[0.2, 0.3, 0.45, 0.52]} outputs={[0, 1, 1, 0]} rise={40} className="absolute inset-x-0 bottom-0 max-w-2xl">
              <p className="mono text-[11px] uppercase tracking-widest text-white/80">{copy.stepOrigin}</p>
              <h2 className="display mt-3 text-5xl leading-[0.95] md:text-7xl" style={{ color: tint }}>
                {copy.sourced}
              </h2>
              <p className="mono mt-5 text-sm uppercase tracking-wide text-white">{copy.originLine}</p>
            </Fade>

            {/* 03 — the powder, the facts */}
            <Fade progress={p} inputs={[0.45, 0.55, 0.7, 0.77]} outputs={[0, 1, 1, 0]} rise={40} className="absolute inset-x-0 bottom-0">
              <p className="mono text-[11px] uppercase tracking-widest text-white/80">{copy.stepPowder}</p>
              <p className="mt-3 max-w-2xl text-xl leading-snug text-white md:text-2xl">{copy.description}</p>
              <dl className="mono mt-7 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-4 border-t border-white/30 pt-5 text-[11px] uppercase tracking-wide md:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-white/65">{f.label}</dt>
                    <dd className="mt-1 text-[13px] normal-case tracking-normal text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Fade>

            {/* 04 — where it goes */}
            <Fade progress={p} inputs={[0.72, 0.82, 1]} outputs={[0, 1, 1]} rise={40} className="absolute inset-x-0 bottom-0">
              <p className="mono text-[11px] uppercase tracking-widest text-white/80">{copy.stepUse}</p>
              <ul className="display mt-4 flex max-w-4xl flex-wrap gap-x-5 gap-y-1 text-3xl uppercase leading-[1.05] md:text-5xl" style={{ color: tint }}>
                {applications.slice(0, 6).map((a, i) => (
                  <li key={a}>
                    {a}
                    {i < Math.min(applications.length, 6) - 1 && <span className="ml-5 text-white/60">✦</span>}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <LocaleLink href={`/contact?need=samples&product=${slug}`} className={BTN.primary}>
                  {copy.ctaPrimary}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </LocaleLink>
                <LocaleLink href={`/contact?product=${slug}`} className={BTN.ghost}>
                  {copy.ctaSecondary}
                  <span aria-hidden className={BTN.arrow}>→</span>
                </LocaleLink>
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
}
