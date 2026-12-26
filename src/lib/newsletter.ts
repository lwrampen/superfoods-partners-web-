import { Resend } from "resend";

// One shared Klaviyo list for Pure Matcha Partners and Superfoods Partners (Leonard, 26 Dec 2026). Needs, in the Vercel
// project: KLAVIYO_PRIVATE_API_KEY (scope: subscriptions:write) and KLAVIYO_LIST_ID. Until they are set, a signup is
// emailed to NEWSLETTER_TO_EMAIL (default RFQ_TO_EMAIL) so no address is lost.
export type SignupInput = { email: string; site: "pmp" | "sfp"; locale?: string; source?: string; page?: string };

const REVISION = "2024-10-15";

export async function subscribeNewsletter(input: SignupInput): Promise<"klaviyo" | "email" | "failed"> {
  const key = process.env.KLAVIYO_PRIVATE_API_KEY, list = process.env.KLAVIYO_LIST_ID;
  if (key && list) {
    try {
      const r = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/", {
        method: "POST",
        headers: { Authorization: `Klaviyo-API-Key ${key}`, revision: REVISION, "Content-Type": "application/vnd.api+json", Accept: "application/vnd.api+json" },
        body: JSON.stringify({
          data: {
            type: "profile-subscription-bulk-create-job",
            attributes: {
              profiles: {
                data: [
                  {
                    type: "profile",
                    attributes: {
                      email: input.email,
                      subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                      properties: { signup_site: input.site, signup_language: input.locale ?? "en", signup_source: input.source ?? "website", signup_page: input.page ?? "" },
                    },
                  },
                ],
              },
            },
            relationships: { list: { data: { type: "list", id: list } } },
          },
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (r.ok) return "klaviyo";
      console.error("newsletter: klaviyo failed", r.status, (await r.text()).slice(0, 300));
    } catch (e) {
      console.error("newsletter: klaviyo error", e instanceof Error ? e.message : e);
    }
  }
  const resend = process.env.RESEND_API_KEY;
  if (!resend) return "failed";
  const to = (process.env.NEWSLETTER_TO_EMAIL || process.env.RFQ_TO_EMAIL || "leonard@purematchapartners.com").split(",").map((s) => s.trim());
  const from = process.env.RFQ_FROM_EMAIL || "Superfoods Partners <sourcing@superfoodspartners.com>";
  const text = `Newsletter signup\n\nEmail: ${input.email}\nSite: ${input.site}\nLanguage: ${input.locale ?? ""}\nSource: ${input.source ?? ""}\nPage: ${input.page ?? ""}\n\n(Klaviyo is not connected yet, add this address to the list by hand.)`;
  const { error } = await new Resend(resend).emails.send({ from, to, replyTo: input.email, subject: `Newsletter signup (${input.site.toUpperCase()})`, text });
  if (error) {
    console.error("newsletter: email fallback failed", error);
    return "failed";
  }
  return "email";
}

export const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length <= 254;
