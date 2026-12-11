"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export type BackdropPhoto = { src: string; alt: string; className?: string };

/**
 * Full-bleed hero photography: the photos cross-fade slowly behind the hero copy,
 * under a dark gradient so light text stays readable. Stays on the first photo for
 * viewers who prefer reduced motion.
 */
export function HeroBackdrop({ photos, intervalMs = 6500 }: { photos: BackdropPhoto[]; intervalMs?: number }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const n = photos.length;

  useEffect(() => {
    if (reduce || n < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % n), intervalMs);
    return () => clearInterval(id);
  }, [reduce, n, intervalMs]);

  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      {photos.map((p, i) => (
        <Image
          key={p.src}
          src={p.src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1400ms] ease-out ${p.className ?? ""} ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-forest/92 via-forest/62 to-forest/48" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/60 via-transparent to-transparent" />
    </div>
  );
}
