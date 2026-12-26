import { subscribeNewsletter, validEmail } from "@/lib/newsletter";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { email?: string; locale?: string; source?: string; page?: string; company_website?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }
  if (body.company_website) return Response.json({ ok: true }); // honeypot
  const email = (body.email ?? "").trim();
  if (!validEmail(email)) return Response.json({ ok: false, error: "invalid-email" }, { status: 400 });
  const r = await subscribeNewsletter({ email, site: "sfp", locale: body.locale, source: body.source, page: body.page });
  if (r === "failed") return Response.json({ ok: false, error: "failed" }, { status: 502 });
  return Response.json({ ok: true });
}
