"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export type ServiceLink = { name: string; href: string };
export type ServicesCopy = {
  label: string;
  blending: { title: string; desc: string; href: string; items: ServiceLink[]; more: string };
  packaging: { title: string; desc: string; href: string; more: string };
};

// Desktop "Services" mega-menu: blending (with the blend pages) and packaging.
// Same open/close behaviour as ProductsMenu; copy arrives pre-translated.
export function ServicesMenu({ copy }: { copy: ServicesCopy }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
  const { blending, packaging } = copy;

  return (
    <div ref={wrapRef} className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-sm text-stone transition-colors hover:text-green"
      >
        {copy.label}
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
        className={`absolute left-1/2 top-[calc(100%+0.9rem)] z-50 w-[min(88vw,620px)] -translate-x-1/2 transition-all duration-150 ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="overflow-hidden border border-stone/15 bg-oat shadow-[0_30px_80px_-40px_rgba(20,39,27,0.5)]">
          <ul className="grid grid-cols-2 gap-x-6 p-4">
            <li>
              <Link href={blending.href} className="group flex h-full items-start gap-4 px-3 py-3 transition-colors hover:bg-sand">
                <span aria-hidden className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-green text-oat">
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="10" r="4.5" /><circle cx="13" cy="10" r="4.5" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-tight text-green">{blending.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-stone/80">{blending.desc}</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href={packaging.href} className="group flex h-full items-start gap-4 px-3 py-3 transition-colors hover:bg-sand">
                <span aria-hidden className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-lime text-forest">
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4.5" y="6" width="11" height="10" rx="1.5" /><path d="M7 6V4.5h6V6" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-tight text-green">{packaging.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-stone/80">{packaging.desc}</span>
                </span>
              </Link>
            </li>
          </ul>
          <ul className="mono flex flex-wrap gap-x-5 gap-y-1 border-t border-stone/15 px-7 pt-4 text-[11px] uppercase tracking-wide text-stone/70">
            {blending.items.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="transition-colors hover:text-green">{b.name}</Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-x-6 px-4 pb-2 pt-2">
            <Link href={blending.href} className="group block px-3 py-3 transition-colors hover:bg-sand">
              <span className="block text-[15px] font-semibold text-green">
                {blending.more} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
            <Link href={packaging.href} className="group block px-3 py-3 transition-colors hover:bg-sand">
              <span className="block text-[15px] font-semibold text-green">
                {packaging.more} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
