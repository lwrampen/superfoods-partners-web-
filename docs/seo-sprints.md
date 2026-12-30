# SEO-sprints — superfoodspartners.com

Tweewekelijks log (elke sprint één PR ter review). Nieuwste entry bovenaan.

## Prioriteiten vanaf 15 nov 2026

Hong Kong is een groeimarkt (Leonard, 15-11): kantoor en voorraad in Hong Kong (ube op voorraad). Pagina `/hong-kong` staat live in 6 talen
(incl. zh-Hant). HK-tracking (zoekwoorden en + zh-TW, locatie 2344, HK-vragen in de AI-meting) start met de metingen van 20 nov.
Elke sprint: controleer HK-rankings en -vertoningen en de zh-Hant-pagina's. Zie ook `docs/seo/content-calendar.md` (HK-onderwerpen).

Roadmap Q4 2026 – Q1 2027 (besluit Leonard, 20-10):
1. Ube-hub + SFP-categorieën (hibiscus, theepoeders, lion's mane)
2. Europa eerst (voor de SFP-categorieën)
3. Linkprogramma (1 asset of outreach-pakket per sprint, in `docs/outreach/`)
4. Afbakening SFP ↔ PMP. Matcha en hojicha zijn van Pure Matcha Partners: op SFP komen geen nieuwe pagina's of meta's die op matcha of hojicha mikken.

Doelen eind Q1 2027: top-10 op 10/40 gevolgde termen · 25 echte verwijzende domeinen · 500 klikken/28d · elke organische RFQ gemeten.

## Ube-offensief (besluit Leonard, 22-10) — prioriteit 1 voor elke SFP-sprint

Ube blijft op superfoodspartners.com: één domein bouwt alle autoriteit op. Pure Ube Partners is het specialist-label (net als PMP), maar zonder eigen site.
`pureubepartners.com` is alleen een 308-redirect.

**Paginastructuur (hub & spoke): elke pagina mikt op één taak, er is geen kannibalisatie**

| Rol | URL | Mikt op |
|---|---|---|
| Merk | `/pure-ube-partners` | alleen "Pure Ube Partners" |
| Commercieel (money page) | `/products/ube` | ube powder, purple yam powder, wholesale/bulk/supplier, organic ube powder; DE Ube-Pulver |
| Informatief (gidsen) | `/insights/*` | what is ube, ube vs taro, ube vs purple sweet potato, ube flavor, ube latte, toepassingen |
| Herkomst | `/origins/philippines-ph`, `/origins/china-cn` | ube powder Philippines, herkomst en seizoen |

Elke gids linkt naar `/products/ube`. De PDP en de merkpagina linken terug naar de gidsen.

**Zoekvolumes (DataforSEO, 22-10, per maand)**

| Term | Markt | Volume | Opmerking |
|---|---|---|---|
| what is ube | US | 90.500 | info, AI-antwoorden; zh-Hant-gids staat al op pos. 7 |
| ube flavor | US | 27.100 | info |
| ube vs taro | US | 14.800 | info, nog geen gids |
| ube powder | US | 12.100 | kern-commercieel |
| purple yam powder | US | 12.100 | kern-commercieel |
| ube latte | US | 8.100 | café/foodservice-hoek |
| Ube Pulver | DE | 4.400 | `/de/products/ube` |
| ube powder | UK | 1.900 | |
| ube vs purple sweet potato | US | 1.600 | identiteit; FAQ staat er (#52) |
| ube poeder | NL | 1.300 | er is geen NL-locale; de EN-pagina bedient NL |
| organic ube powder | US | 390 | CPC $2,46 |
| ube powder bulk / wholesale / supplier | US | 30 / 20 / 10 | weinig volume, maar CPC $6–9 = pure koopintentie. Moet makkelijk top-3 worden (concurrenten hebben amper echte links) |

**Backlog (op volgorde; per sprint 1–2 items naast de meting)**
1. Indexering `/products/ube` in 6 locales bewaken: URL Inspection elke sprint, tot alle locales *Indexed* zijn.
2. Structured data: `Organization` met `brand` Pure Ube Partners op de merkpagina, en `Product` met `brand` op `/products/ube`.
3. Nieuwe gids "Ube vs taro vs purple sweet potato" (14,8k + 1,6k): de hoek van de botanische identiteit. Laat de wekelijkse blog dit oppakken.
4. EN-gids "What is ube powder" uitbreiden richting "what is ube" (90,5k), met FAQPage en een duidelijke lede voor AI-extractie.
5. Gids "Ube latte & café menus: formulating with ube powder" (8,1k), met een link naar de PDP-sectie over toepassingen.
6. `/de/products/ube` inhoudelijk verdiepen voor "Ube Pulver" (4,4k), met toepassingen en FAQ in natuurlijk Duits.
7. `/origins/philippines-ph`: een ube-specifieke alinea (herkomst, seizoen, verwerking). Alleen feiten die Leonard aanlevert.
8. Optioneel na Q1: een NL-locale, als NL-verkeer blijft groeien (nu land #1 op klikken).

**Aanbod (Leonard, 26-10):** naast ube (Dioscorea alata) leveren we ook **taro en blends**, en we kiezen per toepassing het juiste product. Leg de site dus nooit vast op "alleen purple yam". Botanische uitleg (ube ≠ taro ≠ purple sweet potato) mag wel, maar dan altijd met "we adviseren het juiste materiaal". Er komt pas een taro-productpagina als Leonard herkomst, vormen en certificaten aanlevert.

Niet doen: ube-claims verzinnen (organic, certificaten en vormen alleen zoals in `catalog.ts`), gezondheidsclaims, en de merkpagina laten concurreren met `/products/ube`.

**Links:** ongeveer 40% van het linkbudget (€2.000/mnd) gaat naar SFP, met ube voorop. Denk aan de ube-identiteitspitch (`docs/outreach/`), Faire, blogs over Filipijns eten en bakken, en eventueel een ube-marktrapport als data-asset in Q1.
Het plan staat in `docs/seo/linkbuilding/` op de `seo-tracking`-branch.

**Ube-doelen eind Q1 2027**
- `/products/ube` geïndexeerd in alle 6 locales.
- Top-3 op ube powder wholesale / bulk / supplier (US).
- Top-20 op "ube powder" en "purple yam powder" (US).
- Top-10 op "Ube Pulver" (DE).
- 10 kwaliteitsdomeinen die naar ube-pagina's linken.
- ≥ 20 ube-RFQ's per 28 dagen (nu 11).

---

## 2026-12-30 — EN "ube vs taro" snippet, "organic" op de lion's-mane-pagina, hibiscus-duplicaat opgeruimd

### Data-snapshot
Search Console (sc-domain), 30 nov t/m 27 dec vs. 2 nov t/m 29 nov (laatste dag met data: 27-12):

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 156 | 148 |
| Vertoningen | 11.966 | 6.988 |
| CTR | 1,30% | 2,12% |
| Gem. positie | 11,2 | 11,9 |
| RFQ's (`generate_lead`, GA4, 28 dagen) | 21 | 21 |
| Sessies uit organisch zoeken | 269 | 248 |
| Sessies via AI-assistenten | 10 | 37 |

- De vertoningen groeien met 71%, de klikken met 5%. De CTR daalt dus verder; de groei komt vooral van pagina's op positie 6 tot 10 met een lage CTR: de EN-gids "ube vs taro" (2.417 vertoningen, 7 klikken) en de zh-Hant-hub (3.607 vertoningen, 37 klikken).
- Landen (vertoningen / klikken): VS 3.033 / 18, Taiwan 1.724 / 29, Hong Kong 1.316 / 23.
- GA4: `generate_lead` is nog steeds geen key event (alle kanalen tonen 0 key events). Het kanaal AI-assistenten is verder gedaald (37 naar 10 sessies, niet verklaard).
- DataforSEO (VS, per maand): "ube vs taro" 14.800, "ube vs purple sweet potato" 1.900, "is taro ube" 1.600, "is ube a sweet potato" 720, "organic lion's mane powder" 320, "is taro purple yam" 50.

**Effect vorige sprint (16-12)**
- zh-Hant "ube vs taro" (nulmeting: 495 vertoningen, 5 klikken, positie 9,6): nu 866 vertoningen, 11 klikken, positie 8,0. Het doel (≥ 5 klikken) is gehaald.
- zh-Hant "what is ube powder" (nulmeting: CTR 0,84%, 3.583 vertoningen): nu CTR 1,03% bij 3.607 vertoningen, positie 6,3, 37 klikken (was 10 in de vorige periode). Het doel (CTR ≥ 1,2%) is nog niet gehaald, de richting klopt.
- `/products/ube` (nulmeting: positie 18,9, 22 klikken): positie 15,6, maar 13 klikken bij 664 vertoningen. De positie verbetert, de klikken niet.
- De Engelse hub `/insights/what-is-ube-powder` en de post "ube powder vs extract vs paste" staan nog op *Discovered – currently not indexed*. De hub-link op `/products/ube` heeft dat niet veranderd. De posts van 14 t/m 28 december zijn nog onbekend bij Google; de meeste EN-gidsen van oktober en november zijn wel geïndexeerd (uitzondering: de ube-latte-gids).
- Duitse smaakgids (nulmeting 610 vertoningen, positie 13,2, 0 klikken): 528 vertoningen, positie 13,3, nog steeds 0 klikken.

### Ingrepen
1. **EN "ube vs taro": titel en beschrijving geven het antwoord.** De pagina heeft 2.417 vertoningen op positie 9,5 maar een CTR van 0,29%. De queries zijn vragen ("is purple sweet potato the same as taro", "ube vs taro vs yam", "is taro purple yam"). Titel: "Ube vs Taro vs Purple Sweet Potato: Not the Same Plant" (54 tekens). Beschrijving (152 tekens) begint met "No. Ube is a purple yam (Dioscorea alata), taro is a corm and purple sweet potato is a sweet potato." De Chinese tekens zijn uit de Engelse beschrijving gehaald; die staan op de zh-Hant-pagina, die zijn eigen meta houdt. Nieuwe FAQ "Is taro a purple yam?" (en + zh-Hant).
2. **Lion's mane-productpagina: "organic" in titel en beschrijving, in alle zes talen.** De pagina heeft 433 vertoningen op positie 29,9 (1 klik), op queries als "organic lion's mane powder supplier", "bulk organic lion's mane powder supplier" en "organic lion's mane powder exporter". De titel noemde alleen "bulk supplier". Nu: "Organic Lion's Mane Powder Bulk Supplier — Fruiting Body" en een beschrijving van 154 tekens (was 185 tot 217, dus afgekapt). De catalogus noemt voor lion's mane de vormen organic en conventional en het keurmerk USDA Organic; er staat geen nieuwe claim in.
3. **Hibiscus: twee posts op dezelfde zoekterm, één opgeruimd.** Mijn maandagpost van 28-12 ("Hibiscus powder as a natural red colour") en de Blog Studio-post van 30-12 (Judith, zes talen, "Hibiscus powder as a natural red food colouring") concurreren met elkaar. De Studio-post blijft staan. De statische post is uit `insights.ts` gehaald en `/insights/hibiscus-powder-natural-red-colour-what-to-expect-and-how-to-specify` (alle talen) verwijst met een 308-redirect naar de Studio-post. Beide posts waren nog onbekend bij Google, dus er gaat niets verloren. De content-calendar is bijgewerkt.

### Verwacht effect
- EN "ube vs taro": CTR van 0,29% naar ≥ 1,0% bij gelijke positie (ongeveer +17 klikken per 28 dagen).
- Lion's mane: positie van 30 naar ≤ 20 op "organic lion's mane powder supplier". Het volume is klein; dit is een eerste stap, geen groeibron.
- Hibiscus: één pagina krijgt alle signalen; de Studio-post moet binnen enkele weken geïndexeerd zijn.

### Risico's
- De titelwijziging op de EN "ube vs taro"-pagina raakt de pagina met de meeste vertoningen van de EN-site (2.417). Bij een daling is een revert eenvoudig: `metaTitle` en `metaDescription` van `ube-vs-taro-vs-purple-sweet-potato` in `src/data/insights.ts`.
- De vertalingen van de lion's-mane-meta (de/es/fr/pl/zh-Hant) zijn niet door een moedertaalspreker gecontroleerd.
- De redirect van de hibiscuspost is een besluit van Leonard: wil je mijn post houden en de Studio-post weghalen, dan draai je de redirect om. De Studio-post heeft de betere dekking (zes talen, eigen beeld).

### Volgende sprint meten
- EN "ube vs taro": CTR en positie (nulmeting: 2.417 vertoningen, 7 klikken, CTR 0,29%, positie 9,5) en de queries "is taro purple yam" en "ube vs taro vs yam".
- `/products/lions-mane`: positie op "organic lion's mane powder supplier" (nulmeting 35,3) en klikken (nulmeting 1).
- Hibiscus: indexatiestatus van de Studio-post en de posities op "hibiscus powder natural red".
- Hub `/insights/what-is-ube-powder`: indexatiestatus (nog *Discovered – currently not indexed*).
- `/products/ube`: klikken (nulmeting 13 bij 664 vertoningen, positie 15,6) en RFQ's.
- zh-Hant "what is ube powder": CTR (nulmeting 1,03%).
- GA4: RFQ's (nulmeting 21) en het kanaal AI-assistenten (nulmeting 10).

### Acties voor Leonard
- Vraag in Search Console handmatig indexering aan voor `/insights/what-is-ube-powder`, `/insights/ube-powder-vs-ube-extract-vs-ube-paste-which-format`, `/insights/ube-milk-tea-and-ube-drinks-formulating-with-ube-powder`, `/insights/sourcing-superfood-powders-hong-kong-local-ube-stock` en de Studio-post over hibiscus.
- Zet `generate_lead` als key event in GA4.

### Kandidaten voor de volgende sprint
- De Engelse insights worden traag geïndexeerd. Een blok met de nieuwste gidsen op de homepage zou de interne links versterken; dat is een ontwerpkeuze voor Leonard.
- Duitse smaakgids: de pagina krijgt Engelse queries; voeg interne links toe vanuit de Duitse pagina's.
- es/fr/pl-beschrijvingen van `what-is-ube-powder` (168 tot 186 tekens, afgekapt).
- Een Verenigde Staten-gerichte sectie of pagina: de VS levert 3.033 vertoningen maar 18 klikken.

## 2026-12-16 — Hub-link op de ube-productpagina en "Ube 中文" in de zh-Hant-metas

### Data-snapshot
Search Console (sc-domain), 16 nov t/m 13 dec vs. 19 okt t/m 15 nov (laatste dag met data: 13-12):

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 177 | 118 |
| Vertoningen | 9.969 | 3.786 |
| CTR | 1,78% | 3,12% |
| Gem. positie | 11,7 | 12,2 |
| RFQ's (`generate_lead`, GA4, 16 nov t/m 15 dec) | 20 | 21 |
| Sessies uit organisch zoeken | 293 | 194 |
| Sessies via AI-assistenten | 16 | 41 |

- De vertoningen groeien (+163%) vooral door de zh-Hant-gids "what is ube powder" (3.583 vertoningen, 30 klikken, positie 6,6, CTR 0,84%). Daardoor daalt de CTR van de site als geheel, terwijl de klikken met 50% stijgen. Taiwan (1.611 vertoningen, 21 klikken) en Hong Kong (1.058 / 28) leveren de meeste vertoningen; Nederland blijft het land met de meeste klikken (199 / 45). De VS heeft 2.164 vertoningen op gemiddeld positie 17 en 17 klikken.
- GA4: organische RFQ's 9 (4 via `/products/ube`, 2 via `/`), AI-assistenten 3 (2 via `/products/ube`), direct 4. `generate_lead` is nog steeds geen key event. Het kanaal "Unassigned" is gedaald van 183 naar 27 sessies; sessies via AI-assistenten zijn gedaald van 41 naar 16 (niet verklaard).
- Hong Kong: bijna alle vertoningen komen van de zh-Hant-gids op de zoekterm "ube" (454 vertoningen, positie 6,7). `/hong-kong` heeft 79 vertoningen (9 uit Hong Kong).
- DataforSEO `ranked_keywords` (VS): 22 termen met > 100 zoekopdrachten per maand, bijna allemaal via `ube-vs-taro-vs-purple-sweet-potato`, maar op positie 13 tot 91: "ube vs purple sweet potato" 1.900 (positie 41), "is taro ube" 1.600 (41), "taro purple yam" 2.400 (68), "ube in chinese" 390 (13, de zh-Hant-versie). Voor "ube powder supplier" en "ube powder bulk" staan in de top 10 alleen leveranciers- en B2B-pagina's.
- URL Inspection: `/insights/what-is-ube-powder` (de Engelse hub) staat al meer dan twee weken op *Discovered – currently not indexed*. Geïndexeerd: `/`, `/products/ube`, de zh-Hant-hub, de kleurgids, `/hong-kong` en `/products/lions-mane`. De post van 14-12 is nog onbekend bij Google (twee dagen oud). `superfoodspartners.com` zonder www is een correcte redirect.

**Effect vorige sprint (02-12)**
- zh-Hant "ube vs taro" (nulmeting: 353 vertoningen, positie ~10, 0 klikken): nu 495 vertoningen, 5 klikken, positie 9,6. De vertaling werkt.
- DE smaakgids (nulmeting: 418 vertoningen, positie 14,1, 0 klikken): nu 610 vertoningen, positie 13,2, nog steeds 0 klikken. De Duitse pagina krijgt veel Engelse queries ("ube flavor" 72 vertoningen).
- zh-Hant "what is ube powder" (nulmeting: 2.698 vertoningen, CTR 0,56%): CTR nu 0,84% bij 3.583 vertoningen. De nieuwe titel uit #90 werkt, maar de CTR is nog laag.
- `/products/ube`: 542 vertoningen, 22 klikken, positie 18,9 (was 15,8). De kortere meta uit #127 staat sinds 14-12 live en is nog niet te meten.

### Ingrepen
1. **Zichtbare link naar de Engelse hub op `/products/ube`.** De hub `what-is-ube-powder` is al weken niet geïndexeerd en kreeg tot nu toe alleen interne links onderaan de productpagina (gidsenblok), op `/pure-ube-partners` en `/hong-kong`. Direct onder de introductie van de productpagina staat nu de link "What is ube powder? Read the guide", in alle 6 talen. De productpagina is een van de best geïndexeerde pagina's en levert de meeste RFQ's.
2. **zh-Hant "ube vs taro": "Ube 中文" in titel en meta.** De pagina kreeg 248 vertoningen op "ube in chinese" (positie 9,2, 0 klikken). Titel: "Ube 中文是什麼？紫山藥 vs 芋頭 vs 紫薯差別". De beschrijving begint met "Ube 中文是紫山藥 (Dioscorea alata)", dezelfde term die de pagina zelf in de tekst uitlegt.
3. **zh-Hant "what is ube powder": zoektermen in vereenvoudigd Chinees en "中文" in de beschrijving.** Een derde van de queries op deze pagina is vereenvoudigd ("ube是什么" 258 vertoningen, "ube 是什么" 80, "你知道最近很火的ube是什么吗" 85) en kreeg 0 klikken. De beschrijving begint nu met "Ube 是什麼（ube是什么）？Ube 的中文是紫山藥".
4. **Geen ingreep, wel een actie voor Leonard:** vraag in Search Console handmatig indexering aan voor `/insights/what-is-ube-powder`, `/insights/ube-powder-vs-ube-extract-vs-ube-paste-which-format` en `/zh-Hant/insights/ube-vs-taro-vs-purple-sweet-potato`, en zet `generate_lead` als key event in GA4.

### Verwacht effect
- Hub: geïndexeerd binnen enkele weken na de nieuwe link (Search Console, URL Inspection). Is hij na twee sprints nog niet geïndexeerd, dan is externe verwijzing of een samenvoeging met `what-is-ube-powder` in zh-Hant de volgende stap.
- zh-Hant "ube vs taro": van 0 naar ≥ 5 klikken per 28 dagen op "ube in chinese" en "ube 中文".
- zh-Hant "what is ube powder": CTR van 0,84% naar ≥ 1,2% bij gelijke positie.

### Risico's
- De Chinese titel en beschrijving zijn niet door een moedertaalspreker gecontroleerd. De vereenvoudigde variant "ube是什么" in een Traditioneel-Chinese beschrijving is een bewuste keuze en kan er voor lezers uit Taiwan of Hong Kong ongebruikelijk uitzien; laat het nalopen.
- De hub-link staat alleen op de ube-pagina; andere productpagina's zijn niet aangepast.
- De wijzigingen aan de zh-Hant-metas raken de grootste pagina van de site (3.583 vertoningen): bij een daling is een revert eenvoudig (twee regels in `src/data/insights.ts`).

### Volgende sprint meten
- `/insights/what-is-ube-powder`: indexatiestatus (nu *Discovered – currently not indexed*).
- zh-Hant "ube vs taro": klikken en positie op "ube in chinese" / "ube 中文" (nulmeting: 248 vertoningen, positie 9,2, 0 klikken).
- zh-Hant "what is ube powder": CTR (nulmeting 0,84% bij 3.583 vertoningen) en de vereenvoudigde queries (nulmeting 0 klikken).
- `/products/ube`: positie (nulmeting 18,9), klikken en RFQ's (nulmeting: 22 klikken, 4 organische RFQ's) na #127.
- DE smaakgids (nulmeting 610 vertoningen, positie 13,2, 0 klikken) en de post van 14-12 ("ube powder vs extract vs paste").
- GA4: kanaal AI-assistenten (nulmeting 16 sessies, was 41) en RFQ's (nulmeting 20, organisch 9).

### Kandidaten voor de volgende sprint
- Duitse smaakgids: de pagina krijgt Engelse queries ("ube flavor"); voeg interne links vanuit de Duitse pagina's toe of een Duits-Engelse titelvariant.
- es/fr/pl-beschrijvingen van `what-is-ube-powder` zijn nog 168 tot 186 tekens (afgekapt).
- Vertaal de latte-, melkthee- en kleurgidsen naar zh-Hant en Duits.
- Een Verenigde Staten-gerichte sectie of pagina: de VS heeft de meeste vertoningen (2.164) op positie 17, maar het minste verkeer per vertoning.

## 2026-12-02 — zh-Hant "ube vs taro" en Duitse smaakgids vertaald

### Data-snapshot
Search Console (sc-domain), 3 nov t/m 30 nov vs. 6 okt t/m 2 nov (laatste dag met data: 30-11):

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 163 | 110 |
| Vertoningen | 7.304 | 2.060 |
| CTR | 2,23% | 5,34% |
| Gem. positie | 11,8 | 10,2 |
| RFQ's (`generate_lead`, GA4) | 21 | 17 |
| Organische RFQ's | 9 | 5 |
| RFQ's via AI-assistenten | 7 | 3 |

- GA4-sessies uit organisch zoeken: 238 vs. 187; het kanaal "Unassigned" is gedaald van 147 naar 46 sessies (nog niet verklaard). `generate_lead` is nog steeds geen key event.
- De vertoningen groeien vooral door de zh-Hant-gids "what is ube powder" (2.698 vertoningen, 15 klikken, positie 7,3, CTR 0,56%), Taiwan (1.079 vertoningen, 20 klikken) en Hong Kong (662 / 33). Nederland blijft het land met de meeste klikken (215 vertoningen, 39 klikken).
- `/products/ube`: 519 vertoningen (was 106), 20 klikken (was 6), maar positie 15,8 (was 10,2): meer queries, lagere gemiddelde positie. `/` heeft 72 klikken (was 65).
- Pagina's met vertoningen zonder passende taal: `/de/insights/what-does-ube-taste-like-ube-flavor-guide` (418 vertoningen, positie 14,1, 0 klikken, Engelse tekst) en `/zh-Hant/insights/ube-vs-taro-vs-purple-sweet-potato` (353 vertoningen, positie ~10, Engelse tekst; "ube in chinese" 251 vertoningen op positie 9,1).
- DataforSEO (maandvolume): ube vs taro 14.800 (US), ube taro 2.400 (US), ube in chinese 390 (US), ube 中文 260 (HK, zh-TW), ube 2.400 (HK), 紫山藥 110, DE: ube pulver 5.400, was ist ube 4.400, ube geschmack 880.

**Effect vorige sprint (18-11)**
- De PR van 18-11 (#90: canonical naar Engels voor EN-only gidsen, zh-Hant-meta van "what is ube powder") is **nog niet gemerged**, dus er is niets te meten. De zh-Hant-gids krijgt 2.698 vertoningen met een CTR van 0,56%: de nieuwe titel en beschrijving uit #90 zijn juist voor die pagina gemaakt.
- De refresh van `ube-vs-taro-vs-purple-sweet-potato` (19-11) werkt: 832 vertoningen (was 18), positie 11,4 (was 13,7), 2 klikken.
- URL Inspection: de nieuwe gidsen (kleur 24-11, halaya 1-12, hibiscus 30-11) zijn binnen enkele dagen geïndexeerd. De EN-gids `what-is-ube-powder` en de ube-latte-gids staan nog op *Discovered – currently not indexed* (was: onbekend). `/products/hibiscus` en `/products/lions-mane` zijn nu geïndexeerd.

### Ingrepen
1. **zh-Hant-vertaling van "Ube vs taro vs yam vs purple sweet potato".** De pagina kreeg 353 vertoningen met Engelse tekst, op queries als "ube in chinese" en "ube 芋頭". Titel, meta, lede, alle secties, key facts en de 9 FAQ's staan nu in Traditioneel Chinees; de vergelijkingstabel blijft Engels (de tabelcellen zijn taalneutraal in `insights.ts`). Hreflang: zodra #90 gemerged is, noemt de EN-pagina alleen EN en zh-Hant als vertaalde versies.
2. **Duitse vertaling van de smaakgids "What does ube taste like".** De Duitse pagina kreeg 418 vertoningen met Engelse tekst. "ube geschmack" heeft 880 zoekopdrachten per maand in Duitsland. Alles staat nu in natuurlijk Duits (Sie), inclusief key facts en FAQ's; de zoekvolumes in de tekst zijn aangepast met de Duitse term.
3. **Geen ingreep, wel een actie voor Leonard:** merge #90 (de canonical-opruiming en de zh-Hant-meta van de grootste pagina) en vraag handmatig indexering aan voor `/insights/what-is-ube-powder` en de ube-latte-gids.

### Verwacht effect
- zh-Hant vs-taro: van Engelse naar Chinese content op een pagina die al op positie ~9–10 staat; doel positie ≤ 7 en ≥ 5 klikken per 28 dagen op "ube in chinese" / "ube 芋頭".
- DE smaakgids: de pagina gaat meedoen op "Ube Geschmack" in plaats van op de Engelse query, doel top 10 en ≥ 5 klikken per 28 dagen.
- Geen risico voor de EN-pagina's: de Engelse tekst is niet aangeraakt.

### Risico's
- Vertalingen zijn niet door een moedertaalspreker gecontroleerd; Leonard of een collega met Chinees en Duits kan ze snel nalopen. De botanische namen staan overal in beide talen.
- De tabel op de zh-Hant-pagina blijft Engels.
- Zonder #90 blijven de overige 4 locales (es, fr, pl en voor de smaakgids zh-Hant) Engelse kopieën onder een eigen URL.
- Beide PR's wijzigen `docs/seo-sprints.md` op dezelfde plek; bij het mergen kan een kleine conflict-oplossing nodig zijn.

### Volgende sprint meten
- zh-Hant vs-taro (nulmeting: 353 vertoningen, positie ~10, 0 klikken) en de DE smaakgids (418 vertoningen, positie 14,1, 0 klikken).
- zh-Hant what-is-ube-powder: CTR (nulmeting 0,56% bij 2.698 vertoningen) zodra #90 live is.
- URL Inspection: `/insights/what-is-ube-powder`, ube-latte-gids.
- GA4: RFQ's (nulmeting 21, organisch 9, AI 7), kanaal "Unassigned" (46).

### Kandidaten voor de volgende sprint
- Titel/meta `/products/ube` (positie 15,8, 519 vertoningen) en `/products/lions-mane` (209 vertoningen op positie 31).
- Vertaal de latte-, melkthee- en kleurgidsen naar zh-Hant en Duits zodra de vertalingen van deze sprint resultaat laten zien.
- `generate_lead` als key event instellen in GA4 (Leonard).

## 2026-11-18 — Duplicaten van EN-gidsen opruimen, zh-Hant "what is ube"-meta

### Data-snapshot
Search Console (sc-domain), 19-10 t/m 15-11 vs. 21-09 t/m 18-10:

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 118 | 100 |
| Vertoningen | 3.786 | 1.112 |
| CTR | 3,1% | 9,0% |
| Gem. positie | 12,2 | 9,8 |
| RFQ's (`generate_lead`, GA4, alle kanalen) | 17 | 17 |
| Organische RFQ's | 7 | 5 |

- Vertoningen ×3,4, maar bijna alles komt van één pagina: de zh-Hant-gids "what is ube powder" (1.318 vertoningen, 5 klikken, CTR 0,4%, positie 8,0). De zoekopdrachten zijn "ube是什么", "ube 是什麼", "ube" en "ube是紫薯吗". CTR en positie dalen dus mee met de groei: veel vertoningen, nauwelijks klikken.
- Overige pagina's (vertoningen / klikken / positie): `/products/ube` 323 / 12 / 13,5; `/` 304 / 65 / 7,1; `/insights/ube-vs-taro-vs-purple-sweet-potato` 262 / 1 / 14,7; `/zh-Hant/products/ube` 156 / 10 / 6,6; `/products` 123 / 1 / 11,2.
- Hong Kong: 275 vertoningen, 25 klikken (vooral merkzoekopdrachten naar de homepage); Taiwan: 421 vertoningen, 11 klikken. De HK-pagina's staan nog niet in de top-20 van de pagina's.
- GA4-sessies per landingspagina (28d): `/` 209, `/pure-ube-partners` 159, `/products/ube` 69. `generate_lead` is nog steeds geen key event (keyEvents = 0 in de rapportage).
- DataforSEO (maandvolume): what is ube 90,5k (US); ube vs taro 14,8k; is ube a sweet potato 590; "ube" 2,4k (HK, zh-TW); ube 中文 260; 紫山藥 110; "ube 是什麼" 30; DE: ube pulver 5,4k, was ist ube 4,4k, ube geschmack 880.

**Effect vorige sprint (04-11)**
- Kannibalisatie opgelost: de EN-meta mikt op "what is ube", maar `/insights/what-is-ube-powder` is nog steeds *URL is unknown to Google*. De EN-gids is dus niet geïndexeerd; het effect is nog niet te meten.
- URL Inspection nu: `/products/ube` en `/de/products/ube` geïndexeerd (laatste crawl 16 en 17-11); `/products/lions-mane` geïndexeerd (was: Discovered); `/products/hibiscus` en `/insights/ube-latte-cafe-menus-formulating-with-ube-powder` nog *Discovered – not indexed*; de nieuwe koperschecklist (16-11) is nog onbekend.
- zh-Hant-gids: 795 → 1.318 vertoningen, positie 7,7 → 8,0 en CTR 1,4% → 0,4%. De eerste-zin-ingreep van 04-11 heeft de CTR niet verbeterd; de titel was het zwakke punt (zie ingreep 2).

### Ingrepen
1. **Duplicaten van EN-only gidsen (technisch, alle locales).** Zes gidsen bestaan alleen in het Engels (`ube-vs-taro`, ube-latte, ube-flavor, ube-milk-tea, koperschecklist en het matcha-rapport), maar werden onder 5 locale-URL's uitgeleverd met Engelse tekst en een eigen canonical + hreflang naar zichzelf: 30 bijna-identieke URL's. Dat verdunt het crawlbudget van een site met 1 echt verwijzend domein (een mogelijke reden voor *Discovered – not indexed*). Nu: een locale zonder eigen vertaling krijgt een canonical naar de EN-pagina, de hreflang en de sitemap-alternates bevatten alleen echt vertaalde locales (`postLocales()` in `src/data/insights.ts`, `alternatesForLocales()` in `src/i18n/paths.ts`). Zodra een gids een titel in een locale krijgt, gaat die locale vanzelf weer mee. Gidsen die in alle 6 locales bestaan, zijn ongewijzigd.
2. **zh-Hant-meta van "what is ube powder".** Titel: "Ube 是什麼？紫山藥，不是紫薯也不是芋頭｜Ube 粉指南" (antwoord in de titel, ook de kernzin van de lede); beschrijving begint met de vraag en noemt de botanische naam en toepassingen. Alleen zh-Hant: de andere locales hebben geen vergelijkbaar signaal.

### Verwacht effect
- Minder duplicaten en een duidelijkere EN-canonical: de EN-gidsen (`what-is-ube-powder`, vs-taro, koperschecklist, latte) worden binnen 2–4 weken vaker gecrawld; doel is dat de EN-gids "what is ube" geïndexeerd is.
- zh-Hant-gids: CTR van 0,4% naar ≥ 1,5% bij gelijke positie (≈ +12 klikken per 28 dagen).
- Geen risico voor bestaande rankings met omzet: de EN-pagina's en de PDP's zijn niet aangeraakt.

### Risico's
- De zh-Hant- en DE-kopieën van `ube-vs-taro` en de smaakgids (113 en 95 vertoningen, 1 klik) verdwijnen uit de index; hun signalen gaan naar de EN-pagina. Dat is bedoeld.
- Een canonical is een hint, geen bevel: Google mag er in uitzonderingen van afwijken.

### Volgende sprint meten
- URL Inspection: `/insights/what-is-ube-powder`, de koperschecklist, ube-latte, `/products/hibiscus`.
- GSC: zh-Hant-gids (nulmeting 1.318 vertoningen / 0,4% CTR / positie 8,0).
- Search Console, Pagina's: dalen de vertoningen van `/de|/zh-Hant/insights/…` (EN-only) naar nul, en stijgt de EN-pagina?
- GA4: RFQ's (nulmeting 17, waarvan organisch 7). `generate_lead` als key event instellen (Leonard, GA4-beheer).

### Kandidaten voor volgende sprint (niet uitgevoerd)
- Vertaal `ube-vs-taro` naar zh-Hant ("ube 中文" 260/mnd in HK, de pagina had 113 vertoningen op positie ~9) en de smaakgids naar DE ("ube geschmack" 880/mnd).
- DE: "ube pulver" (5,4k) en "was ist ube" (4,4k): de DE-gids en `/de/products/ube` met meta/FAQ in natuurlijk Duits aanscherpen, zodra de DE-pagina's vertoningen laten zien.

---

## 2026-11-04 — Ube-cluster: kannibalisatie, cluster-links, merk-schema

### Data-snapshot
Search Console, 06-10 t/m 02-11 vs. 08-09 t/m 05-10:

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 108 | 73 |
| Vertoningen | 1.945 | 937 |
| CTR | 5,6% | 7,8% |
| Gem. positie | 10,3 | 11,1 |
| RFQ's (`generate_lead`, alle kanalen) | 16 | 14 |
| Organische RFQ's | 5 | 4 |

- **12 van de 16 RFQ's komen binnen op `/products/ube`** (5 direct, 4 organisch, 3 via AI-assistenten).
- `generate_lead` is nog steeds geen key event in GA4 (keyEvents = 0).
- **Nieuw in GA4:** 150 sessies met het kanaal "Unassigned" (vorige periode 0). Waarschijnlijk tracking of UTM's; Leonard laten nakijken.
- Vertoningen verdubbeld, vooral door de zh-Hant ube-gids (795 vertoningen, positie 7,7, CTR 1,4%). Veel zoekopdrachten zijn in vereenvoudigd Chinees ("ube是什么", "ube是紫薯吗").

**Effect vorige sprints**
- `/products/ube` is nu geïndexeerd in **alle 6 locales** (was: alleen EN sinds 25-10). `/products` is ook geïndexeerd. Ube-doel 1 van Q1 is gehaald.
- `/products/hibiscus`, `/products/lions-mane` en de EN-gids `/insights/what-is-ube-powder` staan nog op *Discovered – not indexed*.
- zh-Hant ube-gids: vertoningen 313 → 795, maar CTR 2,9% → 1,4% en positie 7,1 → 7,7.
- `/catalog/ube` (oude URL) heeft nog 131 vertoningen; de 308 naar `/products/ube` blijft staan.

### Ingrepen
1. **Kannibalisatie opgelost (EN).** De EN-meta van "What is ube powder" ging op 21-10 over "ube vs taro & purple sweet potato", en dat is precies het onderwerp van de nieuwe, wél geïndexeerde vs-gids (#57). De EN-meta mikt nu op "what is ube" (90,5k), zonder smaak: "ube flavor" (27,1k) is van de smaakgids van 9-11 (#72), dus de titel is "What Is Ube? Ube Powder Explained: Colour, Uses & Sourcing". De andere locales houden hun meta, omdat de vs-gids daar alleen in het Engels bestaat.
2. **Cluster-links tussen gidsen.** Elke insight toont nu "More guides on this ingredient": de andere gidsen over hetzelfde product. Matcha- en hojicha-gidsen zijn uitgesloten (PMP). Zo linken de geïndexeerde vs- en latte-gids naar de nog niet geïndexeerde EN-gids.
3. **Merk in structured data.** `Product.brand` op de PDP is nu het label waaronder het product valt: ube wordt Pure Ube Partners, matcha en hojicha Pure Matcha Partners, de rest Superfoods Partners. `/pure-ube-partners` krijgt Organization-JSON-LD met `parentOrganization` Superfoods Partners (backlog item 2).
4. **zh-Hant-gids beantwoordt de vraag in de eerste zin:** "Ube 是什麼？Ube 是菲律賓的紫山藥（又稱大薯）……不是紫薯，也不是芋頭。" Dat is de vraag achter de top-zoekopdrachten.
5. **Outreach-pakket** voor de ube-latte-gids: `docs/outreach/2026-11-ube-latte-pitch.md` (thema 3).

### Verwacht effect
- De EN-gids wordt binnen 2–4 weken geïndexeerd en gaat ranken op "what is ube" in plaats van te concurreren met de vs-gids.
- zh-Hant: positie 7,7 → ≤ 6 en CTR terug naar ≥ 3% (ongeveer +15 klikken per 28 dagen).
- Rich results en merkherkenning: Google koppelt Pure Ube Partners aan SFP.

### Volgende sprint meten
- URL Inspection: `/insights/what-is-ube-powder`, `/products/hibiscus`, `/products/lions-mane`.
- GSC: zh-Hant-gids (nulmeting 795 vertoningen / 1,4% / positie 7,7). Vertoningen van de EN-gids op "what is ube".
- GA4: RFQ's (nulmeting 16, waarvan 12 op ube; organisch 5). Is het "Unassigned"-kanaal verklaard?

---

## 2026-10-31 — tussendoor: crawlbudget naar SFP-pagina's (thema 1 + 4)

**Aanleiding (meting 30-10):** SFP staat op 0/52 termen in de top-50. Google indexeert maar een deel van de site: `/products/ube` sinds 25-10 wel, maar `/products`, hibiscus, lion's mane en de EN ube-gids staan op *Discovered – not indexed*, en `/de/products/ube` is onbekend. Met 1 echt verwijzend domein krijgt de site weinig crawls, die nu over ~220 URL's verspreid worden.

**Ingreep:** herkomstpagina's die alleen PMP-producten (matcha/hojicha) leveren — Uji, Shizuoka, Kagoshima, Nara, Gifu, Ibaraki, Kyoto, South China — krijgen `noindex, follow`. Ze gaan uit de sitemap en uit de footer, maar blijven bereikbaar via `/origins`. Dat zijn 48 URL's (8 × 6 talen). SFP-herkomsten (Oost-China, Fujian, China, Filipijnen, Egypte) blijven geïndexeerd.

**Verwacht:** Google besteedt meer crawls aan producten, de ube-hub en de gidsen. Het past ook bij het besluit dat matcha van PMP is.

**Volgende meting:** URL Inspection voor `/products`, `/products/hibiscus`, `/products/lions-mane`, `/insights/what-is-ube-powder` en `/de/products/ube`. Klikken uit Search Console op `/origins/*` (nulmeting 28d: ±70 vertoningen, 1 klik).

---

## 2026-10-21 — Ube-hub: indexering, PDP-meta, ube-identiteit

### Data-snapshot
Search Console (sc-domain), 22-09 t/m 19-10 vs. 25-08 t/m 21-09:

| KPI | Nu | Vorige 28d |
|---|---|---|
| Klikken | 100 | 33 |
| Vertoningen | 1.090 | 1.001 |
| CTR | 9,2% | 3,3% |
| Gem. positie | 9,9 | 22,5 |

- Landen (klikken): NL 28, HK 23, TW 10. De groei komt vooral van branded zoekopdrachten en zh-Hant.
- GA4: organische sessies 166 (was 109). Er waren 17 RFQ's (`generate_lead`, alle kanalen), tegen 12 in de vorige periode. **11 van de 17 kwamen binnen op `/products/ube`** (5 via AI-assistenten, 4 direct, 2 organisch). Organische RFQ's: 4 (was 7).
- Let op: `generate_lead` is in GA4 geen *key event* (keyEvents = 0). Markeer het als key event, anders zijn conversies in rapporten onzichtbaar.
- **Indexering (URL Inspection):** `/` is geïndexeerd. `/products`, `/products/ube`, `/products/hibiscus`, `/products/lions-mane` en `/products/matcha` staan op *Discovered – currently not indexed*. `/de/products/ube` en `/fr/products/ube` zijn *unknown to Google*. Google toont nog de oude `/catalog/*`-URL's (308-redirect sinds 07-09). Het verkeer van `/catalog/ube` daalde van 355 naar 115 vertoningen.
- Sitemap: 36 URL's ingediend, laatst opgehaald 11-10. `lastModified` stond vast op 05-09, dus vóór de hernoeming naar `/products`.
- Rankings (snapshot 20-10, `seo-tracking`): 0/40 gevolgde termen in de top-50. Volgens DataforSEO staat superfoodspartners.com in de VS maar op 3 termen in de top-100.
- Kansen in zh-Hant: `/zh-Hant/insights/what-is-ube-powder` heeft 313 vertoningen, CTR 2,9% en positie 7,1, op "ube是什麼" en "ube是紫薯嗎". De zh-tekst noemde ube 紫薯 (paarse zoete aardappel). Dat is botanisch onjuist: ube is 紫山藥 (*Dioscorea alata*).
- Volumes (DataforSEO): "ube powder" 12.100 en "purple yam powder" 12.100 (VS); "Ube Pulver" 4.400 (DE); "lion's mane powder" 4.400 (VS); "hibiscus powder" 1.900 (VS).

### Ingrepen
1. **Sitemap-lastmod klopt per URL** (thema 1/technisch). Paginadatum gezet op 21-10; insights gebruiken hun eigen `updated`/`date`. Doel: Google een geldig signaal geven om de `/products/*`-URL's opnieuw te crawlen.
2. **Eigen title en meta voor ube, lion's mane en hibiscus, in alle 6 locales** (thema 1 + 2). Het sjabloon gaf "UBE Wholesale — Bulk UBE Supplier", zonder "powder"/"Pulver". Nu staat de kernterm voorop (bijv. "Ube Powder Supplier — Bulk & Wholesale, Philippines" en "Ube-Pulver Großhandel — lila Yams von den Philippinen").
3. **Gidsenblok op de PDP** (thema 1). SFP-productpagina's linken nu naar hun insights (ube → 2 gidsen). Insights linkten al terug naar de PDP. Matcha- en hojicha-PDP's zijn bewust uitgesloten (PMP).
4. **Ube-identiteit gecorrigeerd en uitgebreid** (thema 1). zh-Hant 紫薯 → 紫山藥 in de gids en de homepage-intro, en de foute DE-alt-tekst ("Süßkartoffel") verbeterd. Nieuwe meta (beantwoordt "ube vs taro / is het paarse zoete aardappel?") en een nieuwe FAQ "Is ube the same as purple sweet potato?" in 6 talen.
5. **Outreach-pakket** (thema 3): `docs/outreach/2026-10-ube-identity-pitch.md`.

### Verwacht effect
- Indexering van `/products/ube` en de locale-varianten binnen 2–4 weken, mits Leonard handmatig indexering aanvraagt. Dat is de belangrijkste hefboom: de pagina levert ⅔ van alle RFQ's.
- zh-Hant ube-gids: CTR van 2,9% naar 6%+ op dezelfde vertoningen, dus ongeveer +10 klikken per 28 dagen.
- DE "Ube Pulver" (4.400/mnd): `/de/products/ube` heeft nu een titel die op die term mikt. Eerste vertoningen pas na indexering.

### Volgende sprint meten
- URL Inspection: `/products`, `/products/ube`, `/de/products/ube`, `/fr/products/ube`, `/products/hibiscus`, `/products/lions-mane`.
- GSC: vertoningen en CTR van `/zh-Hant/insights/what-is-ube-powder` (nulmeting 313 / 2,9% / pos 7,1); `/products/ube` tegen `/catalog/ube` (nulmeting 115 vertoningen op `/catalog/ube`).
- GA4: RFQ's per landingspagina (nulmeting 17, waarvan 11 op ube; organisch 4). Is `generate_lead` al een key event?
- Verwijzende domeinen naar de ube-gids (outreach-pakket).
