"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { BTN } from "@/components/btn";

// Short newsletter signup (email only), one newsletter for Superfoods Partners and Pure Matcha Partners: in the footer
// on every page and under insights. The request form carries an optional tick box instead.
export function NewsletterSignup({ variant, source }: { variant: "footer" | "card"; source: string }) {
  const t = useTranslations("newsletter");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "busy" | "ok" | "fail" | "invalid">("idle");
  const dark = true; // footer band and card are both on the dark green

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setState("invalid");
    setState("busy");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale, source, page: window.location.pathname, company_website: String(fd.get("company_website") ?? "") }),
      });
      if (!r.ok) throw new Error();
      setState("ok");
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "newsletter_signup", { source, language: locale, page_path: window.location.pathname });
    } catch {
      setState("fail");
    }
  }

  return (
    <section aria-label={t("title")} data-nl-card={variant === "card" ? "" : undefined} className={variant === "card" ? "rounded-2xl bg-forest p-6 text-oat sm:p-8" : ""}>
      <div className={variant === "footer" ? "grid items-end gap-6 lg:grid-cols-[1fr_1.1fr]" : ""}>
        <div>
          {variant === "card" && <p className="mono text-[11px] uppercase tracking-[0.22em] text-lime">{t("eyebrow")}</p>}
          <p className={variant === "card" ? "display mt-3 text-[clamp(1.8rem,3vw,2.4rem)] leading-[0.95] text-oat" : "display text-2xl leading-none text-lime"}>{t("title")}</p>
          <p className={`mt-3 max-w-md text-sm ${dark ? "text-oat/75" : "text-stone"}`}>{t("text")}</p>
        </div>
        {state === "ok" ? (
          <p className={`rounded-md p-4 text-sm font-medium ${dark ? "bg-oat/10 text-oat" : "bg-lime/15 text-green"}`} role="status">{t("ok")}</p>
        ) : (
          <form onSubmit={onSubmit} noValidate className={variant === "card" ? "mt-6" : ""}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor={`nl-${source}`}>{t("placeholder")}</label>
              <input id={`nl-${source}`} name="email" type="email" required autoComplete="email" placeholder={t("placeholder")} className="h-12 w-full flex-1 border border-stone/25 bg-white px-4 text-[15px] text-green placeholder:text-stone/70 focus:border-green focus:outline-none" />
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <button type="submit" disabled={state === "busy"} className={`${BTN.primary} disabled:opacity-60`}>{t("button")}</button>
            </div>
            <p className={`mt-3 text-xs ${dark ? "text-oat/60" : "text-stone"}`} role={state === "fail" || state === "invalid" ? "alert" : undefined}>
              {state === "fail" ? t("fail") : state === "invalid" ? t("invalid") : t("consent")}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
