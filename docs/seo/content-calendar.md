# Content calendar — Insights (SEO + GEO)

The weekly content Routine reads this file and `docs/seo-sprints.md` (section
"Ube-offensief"), takes the **first unchecked topic** in the queue, writes it as
a post in `src/data/insights.ts`, verifies the build, squash-merges to `main`,
then checks the topic off here. Skip anything that already exists in `insights.ts`.

**Cadence:** 1 post per week, Monday. One post per firing. Keep the voice and
depth consistent with the existing posts (a real buyer's-guide tone — specific,
documented, never fluffy).

**Focus (Leonard, 22-10 and 3-11): full focus on ube.** Work the ube queue first;
only after it, alternate with the other product lines.

**Guardrails for every ube post**
- `relatedProducts: ["ube"]`; mention `/products/ube` and, where it fits, Pure Ube Partners (`/pure-ube-partners`).
- Facts only from `src/data/catalog.ts`: no organic or certificate claims that are not there, no health claims.
- We supply ube (Dioscorea alata), taro and blends and recommend the right material per application. Never write "only purple yam" and never call taro or blends inferior. Botanical explanations are fine, with the message "tell us the application, we advise the right material".
- No taro specs (origin, certificates, forms) until they are in `catalog.ts`.

## Queue — Ube cluster (PRIORITY)

Volumes are DataforSEO, US, per month (see `docs/seo-sprints.md` for the full table).

- [ ] `what-is-ube` — Extend toward "what is ube" (90.5k): clear lede for AI extraction, FAQPage. Update `what-is-ube-powder` or write a companion guide, whichever avoids cannibalisation.
- [ ] `ube-flavor-guide` — What does ube taste like, and how to build the flavour in products (27.1k "ube flavor").
- [ ] `buying-ube-powder-wholesale` — How to buy ube powder wholesale: spec, colour, COA, origin, packaging (ube powder bulk / wholesale / supplier: low volume, CPC $6–9).
- [x] `ube-powder-natural-colour-clean-label` (published 2026-11-23 as `ube-powder-natural-purple-colour-clean-label`) — Ube as a natural violet: colour as an ingredient, what to specify and test. No health claims.
- [x] `ube-halaya-to-scale` (published 2026-11-26 as `ube-halaya-to-scale-ube-powder-dessert-production`) — From ube halaya to scale: using ube powder in commercial dessert production.
- [x] `ube-milk-tea-and-rtd-drinks` (published 2026-12-24 as `ube-milk-tea-and-ube-drinks-formulating-with-ube-powder`) — Ube milk tea, ube drink and RTD formulation (ube drink 3.6k, ube milk tea 1.3k, ube coffee 3.6k).
- [x] `ube-powder-vs-ube-extract-or-paste` (published 2026-12-14 as `ube-powder-vs-ube-extract-vs-ube-paste-which-format`) — Which ube format for which job (powder vs fresh/paste), framed as "tell us the application". Only if the formats can be stated from `catalog.ts`.

## Queue — Hong Kong (growth market, Leonard 15-11)

Hong Kong is a growth market: ube is in stock in Hong Kong (office and stock in Tsuen Wan). Every post links to `/hong-kong`
(6 locales) and `/products/ube`, and gets a zh-Hant angle (Hong Kong usage). Alternate with the ube queue, about one per month.

- [ ] `ube-powder-hong-kong-bakeries-dessert-shops` — Ube powder for Hong Kong bakeries and dessert shops. zh-Hant angle: 香港烘焙店及甜品店用紫薯/紫山藥粉 (ube).
- [ ] `ube-bubble-tea-hong-kong` — Ube for bubble tea in Hong Kong. zh-Hant angle: 香港珍珠奶茶店的香芋/紫薯飲品.
- [x] `sourcing-superfood-powders-hong-kong-local-ube-stock` (published 2026-12-21) — Sourcing superfood powders in Hong Kong with local ube stock. zh-Hant angle: 香港超級食物粉批發及本地庫存.

## Queue — other product lines (after the ube queue; alternate)

- [x] `hibiscus-grades-acidity-beverages` (published 2026-11-30 as `hibiscus-powder-beverages-acidity-colour-formulation`) — Hibiscus: grades, acidity and beverage uses.
- [x] `lions-mane-sourcing-formulation` (published 2026-12-07 as `lions-mane-powder-fruiting-body-vs-mycelium-what-to-specify`) — Lion's mane for nutraceuticals: fruiting-body vs mycelium, forms, formulation.
- [x] `specialty-tea-powders-jasmine-oolong-earl-grey` (published 2026-12-10 as `jasmine-oolong-earl-grey-tea-powder-for-manufacturers`) — Jasmine, oolong & earl grey tea powders for manufacturers.

## Not on SFP — Pure Matcha Partners (decision 20-10)

Matcha and hojicha belong to Pure Matcha Partners. Do **not** write new SFP posts that target matcha or hojicha terms. The earlier matcha topics (formulating with matcha, ordering process, organic certifications, shelf life, cafés, matcha vs green-tea powder) and the hojicha topic are removed from this queue. The existing matcha posts stay as they are.

## People / team (human voice — builds trust, E-E-A-T + GEO)

Posts about the people behind Superfoods Partners so buyers trust the humans,
not just the process.

**ON HOLD — do NOT write individual team profiles until Leonard provides each
person's pronouns / form of address.** German, Spanish, French and Polish force
a grammatical gender, so writing a profile blind risks misgendering a real
person on the live site in six languages. The weekly Routine must SKIP these.

- [ ] (blocked) `meet-wanjin-sourcing` — Profile: Wanjin, supply chain & sourcing.
- [ ] (blocked) `meet-lucinda-quality-control` — Profile: Lucinda, quality control.
- [ ] (blocked) `meet-fannie-sourcing` — Profile: Fannie, sourcing.
- [ ] (blocked) `meet-candy-partnerships` — Profile: Candy, partnerships.

## Published

- [x] `matcha-wholesale-buyers-guide` — pillar (2026-07-29)
- [x] `ceremonial-vs-premium-vs-culinary-matcha` (2026-07-29)
- [x] `how-to-judge-matcha-quality` (2026-07-29)
- [x] `choosing-a-matcha-origin` (2026-07-29)
- [x] `the-people-behind-superfoods-partners` — collective team post (2026-07-30)
- [x] `what-is-ube-powder` — Ube hub (2026-07-30)
- [x] `ube-powder-bakery-rtd-ice-cream` — Ube hub (2026-07-30)
- [x] `matcha-superfood-wholesale-demand-report-2026` — Data-PR report, EN-first (2026-07-30)
- [x] `ube-vs-taro-vs-purple-sweet-potato` — Ube cluster, botanical identity (2026-10-26)
- [x] `ube-latte-cafe-menus-formulating-with-ube-powder` — Ube cluster, café/foodservice (2026-11-02)
- [removed] `hojicha-powder-wholesale-buyers-guide` — published 2026-10-19, removed 2026-10-26 (hojicha now belongs to Pure Matcha Partners); the URL redirects to purematchapartners.com
- [x] `ube-powder-vs-ube-extract-vs-ube-paste-which-format` — Ube cluster, format choice (2026-12-14)
- [x] `sourcing-superfood-powders-hong-kong-local-ube-stock` — Hong Kong, local ube stock and the wider range (2026-12-21)
- [x] `ube-milk-tea-and-ube-drinks-formulating-with-ube-powder` — Ube cluster, drinks and RTD (2026-12-24)
- [x] `hibiscus-powder-natural-red-colour-what-to-expect-and-how-to-specify` — Hibiscus as a natural red colour (2026-12-28); REMOVED 2026-12-30 (sprint): duplicate of the Blog Studio post `hibiscus-powder-as-a-natural-red-food-colouring-applications-and-limitations` (30-12), the URL redirects to it
