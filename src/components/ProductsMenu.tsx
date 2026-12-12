"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export type MenuProduct = { slug: string; name: string; tagline: string; accent: string; tint: string };
export type MenuCopy = {
  byOrigin: string;
  allOrigins: string;
  allProducts: string;
  originsNote: string;
  productsNote: string;
};

// Desktop "Products" menu, in the Pure Matcha Partners manner: one row per product with its colour, its name and
// one line on what it is; the two overview links at the foot. Copy arrives pre-translated as props (same pattern as
// MobileMenu) so this stays a purely presentational client component.
export function ProductsMenu({
  label,
  items,
  copy,
}: {
  label: string;
  items: MenuProduct[];
  copy: MenuCopy;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const pathname = usePathname();

  // Close whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape + click-outside close.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const openNow = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <div ref={wrapRef} className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-sm text-stone transition-colors hover:text-green"
      >
        {label}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          className={`mt-px transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      <div
        className={`absolute left-1/2 top-[calc(100%+0.9rem)] z-50 w-[min(92vw,700px)] -translate-x-1/2 transition-all duration-150 ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="overflow-hidden border border-stone/15 bg-oat shadow-[0_30px_80px_-40px_rgba(20,39,27,0.5)]">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 p-4">
            {items.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex items-center gap-4 px-3 py-3 transition-colors hover:bg-sand"
                >
                  <span
                    aria-hidden
                    className="h-10 w-10 shrink-0 rounded-md border border-stone/10"
                    style={{ background: `linear-gradient(135deg, ${p.accent} 55%, ${p.tint} 55%)` }}
                  />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-tight text-green">{p.name.charAt(0) + p.name.slice(1).toLowerCase()}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-stone/80">{p.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-x-6 border-t border-stone/15 bg-sand/60 px-4 py-2">
            <Link href="/products" className="group block px-3 py-3 transition-colors hover:bg-sand">
              <span className="block text-[15px] font-semibold text-green">
                {copy.allProducts} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
              <span className="mt-0.5 block text-[13px] text-stone/80">{copy.productsNote}</span>
            </Link>
            <Link href="/origins" className="group block px-3 py-3 transition-colors hover:bg-sand">
              <span className="block text-[15px] font-semibold text-green">
                {copy.byOrigin} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
              <span className="mt-0.5 block text-[13px] text-stone/80">{copy.originsNote}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
