// Insights (blog) content. Pillar-and-cluster model for SEO + GEO.
//
// Each post is fully self-contained and localized inline: text fields are a
// Record keyed by locale, resolved with pick() (falls back to English). This
// keeps a whole post in one place and easy to verify. If the hub grows large,
// split localized bodies into insights.<locale>.ts on the content.i18n pattern.

import { routing } from "@/i18n/routing";
import type { Block } from "@/lib/studio/types";
import { jsonPosts } from "./insightsJson";

export type Loc = Record<string, string>;
export type Section = { heading: Loc; body: Loc[] };
export type Fact = { label: Loc; value: Loc };
export type Faq = { q: Loc; a: Loc };
// Data tables (e.g. for reports). Cells are language-neutral strings.
export type DataTable = { title: string; columns: string[]; rows: string[][]; note?: string };

export type InsightPost = {
  slug: string;
  date: string; // ISO, publication date
  updated?: string; // ISO
  author: string; // person name — not translated
  readingMins: number;
  hero?: string; // /photos/... path
  heroAlt: Loc;
  category: Loc;
  authorRole: Loc;
  title: Loc;
  metaTitle: Loc;
  metaDescription: Loc;
  dek: Loc; // deck / standfirst under the title
  lede: Loc; // opening answer paragraph (extractable for AI)
  sections: Section[];
  keyFacts?: Fact[];
  tables?: DataTable[]; // optional data tables (reports)
  faqs?: Faq[];
  relatedProducts?: string[]; // product slugs
  // Posts written in Blog Studio (content/insights/<slug>.json): the body is structured blocks per locale instead of
  // `sections`; text fields in blocks/FAQs may carry **bold**, *italic* and [label](/path).
  blocks?: Record<string, Block[]>;
  heroSize?: { width: number; height: number };
  primaryKeyword?: string;
  studioId?: string;
};

export function pick(l: Loc | undefined, locale: string): string {
  if (!l) return "";
  return l[locale] ?? l[routing.defaultLocale] ?? Object.values(l)[0] ?? "";
}

// Locales in which a post has its own (translated) title; the English copy is shown on the others.
export function postLocales(post: InsightPost): string[] {
  return routing.locales.filter((l) => l === routing.defaultLocale || Boolean(post.title[l]));
}

export function getPost(slug: string): InsightPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

// Small helper to cut per-field boilerplate for the 6 locales.
const L = (en: string, de: string, es: string, fr: string, pl: string, zh: string): Loc => ({
  en,
  de,
  es,
  fr,
  pl,
  "zh-Hant": zh,
});

// English-first helper: content that ships in English now and localizes later.
// pick() falls back to English on every other locale.
const E = (en: string): Loc => ({ en });
// English plus a Traditional Chinese translation (the other locales fall back to English)
const EZ = (en: string, zh: string): Loc => ({ en, "zh-Hant": zh });
// English plus a German translation
const ED = (en: string, de: string): Loc => ({ en, de });

// Hand-written posts (TypeScript). Studio posts (JSON) are appended in POSTS at the end of this file.
export const STATIC_POSTS: InsightPost[] = [
  {
    slug: "matcha-wholesale-buyers-guide",
    date: "2026-07-29",
    author: "Wanjin",
    readingMins: 7,
    hero: "/photos/hero-shade-nets.jpg",
    heroAlt: L(
      "Shade nets over a matcha tea garden before harvest",
      "Schattennetze über einem Matcha-Teegarten vor der Ernte",
      "Mallas de sombra sobre un jardín de té matcha antes de la cosecha",
      "Filets d'ombrage au-dessus d'un jardin de thé matcha avant la récolte",
      "Siatki cieniujące nad ogrodem herbaty matcha przed zbiorem",
      "採收前覆蓋於抹茶茶園上的遮蔭網",
    ),
    category: L("Buyer's guide", "Einkaufsratgeber", "Guía de compra", "Guide d'achat", "Przewodnik kupującego", "採購指南"),
    authorRole: L("Supply chain & sourcing", "Lieferkette & Beschaffung", "Cadena de suministro y abastecimiento", "Chaîne d'approvisionnement & sourcing", "Łańcuch dostaw i sourcing", "供應鏈與採購"),
    title: L(
      "The B2B buyer's guide to matcha wholesale",
      "Der B2B-Einkaufsratgeber für Matcha-Großhandel",
      "La guía B2B para comprar matcha al por mayor",
      "Le guide B2B de l'achat de matcha en gros",
      "Przewodnik B2B po hurtowym zakupie matchy",
      "抹茶批發 B2B 採購指南",
    ),
    metaTitle: L(
      "Matcha Wholesale: The B2B Buyer's Guide (Grades, MOQ, Certs)",
      "Matcha-Großhandel: Der B2B-Einkaufsratgeber (Grade, MOQ, Zertifikate)",
      "Matcha al por Mayor: Guía B2B (Grados, MOQ, Certificaciones)",
      "Matcha en Gros : le Guide B2B (Grades, MOQ, Certifications)",
      "Matcha Hurtowo: Przewodnik B2B (Gatunki, MOQ, Certyfikaty)",
      "抹茶批發：B2B 採購指南（等級、起訂量、認證）",
    ),
    metaDescription: L(
      "How to buy matcha wholesale: grades explained, price and MOQ, organic certifications, incoterms and how to vet a supplier. A practical B2B guide from Superfoods Partners.",
      "Matcha im Großhandel kaufen: Grade erklärt, Preis und MOQ, Bio-Zertifikate, Incoterms und wie man einen Lieferanten prüft. Ein praktischer B2B-Leitfaden von Superfoods Partners.",
      "Cómo comprar matcha al por mayor: grados, precio y MOQ, certificaciones ecológicas, incoterms y cómo evaluar a un proveedor. Una guía B2B práctica de Superfoods Partners.",
      "Comment acheter du matcha en gros : grades, prix et MOQ, certifications bio, incoterms et comment évaluer un fournisseur. Un guide B2B pratique de Superfoods Partners.",
      "Jak kupować matchę hurtowo: gatunki, cena i MOQ, certyfikaty ekologiczne, incoterms i jak ocenić dostawcę. Praktyczny przewodnik B2B od Superfoods Partners.",
      "如何批發採購抹茶：等級解析、價格與起訂量、有機認證、貿易條件，以及如何評估供應商。Superfoods Partners 的實用 B2B 指南。",
    ),
    dek: L(
      "Everything a manufacturer, café group or private-label brand needs to source bulk matcha with confidence — grades, pricing, documentation and the questions that separate a real supplier from a broker.",
      "Alles, was ein Hersteller, eine Café-Gruppe oder eine Private-Label-Marke braucht, um Bulk-Matcha sicher zu beschaffen — Grade, Preise, Dokumentation und die Fragen, die einen echten Lieferanten von einem Zwischenhändler unterscheiden.",
      "Todo lo que un fabricante, grupo de cafeterías o marca de marca blanca necesita para abastecerse de matcha a granel con confianza: grados, precios, documentación y las preguntas que separan a un proveedor real de un intermediario.",
      "Tout ce qu'un fabricant, un groupe de cafés ou une marque de distributeur doit savoir pour s'approvisionner en matcha en vrac en confiance — grades, prix, documentation et les questions qui distinguent un vrai fournisseur d'un courtier.",
      "Wszystko, czego producent, sieć kawiarni lub marka private-label potrzebuje, by pewnie kupować matchę luzem — gatunki, ceny, dokumentacja i pytania, które odróżniają prawdziwego dostawcę od pośrednika.",
      "製造商、連鎖咖啡館或自有品牌採購大宗抹茶所需的一切——等級、價格、文件，以及區分真正供應商與中間商的關鍵問題。",
    ),
    lede: L(
      "Buying matcha wholesale means sourcing bulk green-tea powder — typically from 25 kg up to a full container — direct from an origin or a sourcing partner, with a Certificate of Analysis per batch. Price and suitability come down to grade (ceremonial, premium or culinary), origin, and how the leaf was grown and milled. This guide walks through each decision.",
      "Matcha im Großhandel zu kaufen bedeutet, Bulk-Grüntee-Pulver zu beziehen — typischerweise ab 25 kg bis zum ganzen Container — direkt vom Ursprung oder von einem Beschaffungspartner, mit einem Analysenzertifikat pro Charge. Preis und Eignung hängen vom Grad (Ceremonial, Premium oder Culinary), vom Ursprung und davon ab, wie das Blatt angebaut und gemahlen wurde. Dieser Leitfaden führt durch jede Entscheidung.",
      "Comprar matcha al por mayor significa abastecerse de té verde en polvo a granel — normalmente desde 25 kg hasta un contenedor completo — directamente de un origen o un socio de abastecimiento, con un Certificado de Análisis por lote. El precio y la idoneidad dependen del grado (ceremonial, premium o culinario), el origen y cómo se cultivó y molió la hoja. Esta guía recorre cada decisión.",
      "Acheter du matcha en gros, c'est s'approvisionner en poudre de thé vert en vrac — généralement de 25 kg jusqu'à un conteneur complet — directement à l'origine ou auprès d'un partenaire de sourcing, avec un certificat d'analyse par lot. Le prix et l'adéquation dépendent du grade (ceremonial, premium ou culinary), de l'origine et de la façon dont la feuille a été cultivée et broyée. Ce guide passe en revue chaque décision.",
      "Kupowanie matchy hurtowo oznacza zaopatrywanie się w sproszek z zielonej herbaty luzem — zwykle od 25 kg do pełnego kontenera — bezpośrednio od źródła lub partnera sourcingowego, z Certyfikatem Analizy dla każdej partii. Cena i przydatność zależą od gatunku (ceremonial, premium lub culinary), pochodzenia oraz sposobu uprawy i mielenia liścia. Ten przewodnik omawia każdą decyzję.",
      "批發採購抹茶，意味著以大宗方式取得綠茶粉——通常從 25 公斤到整櫃——直接來自產地或採購夥伴，並附每批的分析證明（COA）。價格與適用性取決於等級（ceremonial、premium 或 culinary）、產地，以及茶葉的栽培與研磨方式。本指南逐一說明每個決策。",
    ),
    sections: [
      {
        heading: L("Grades: ceremonial, premium, culinary", "Grade: Ceremonial, Premium, Culinary", "Grados: ceremonial, premium, culinario", "Grades : ceremonial, premium, culinary", "Gatunki: ceremonial, premium, culinary", "等級：ceremonial、premium、culinary"),
        body: [
          L(
            "Grade is the first decision and the biggest driver of price. Ceremonial matcha is whisked straight with water — vivid green, naturally sweet, fine on the palate — and suits premium lattes, matcha bars and straight service. Premium is the everyday workhorse: balanced colour and flavour for cafés, RTD drinks and daily menu use at scale. Culinary is built to hold its colour and body against other ingredients — for bakery, ice cream, desserts and supplements.",
            "Der Grad ist die erste Entscheidung und der größte Preistreiber. Ceremonial-Matcha wird pur mit Wasser aufgeschlagen — leuchtend grün, natürlich süß, fein am Gaumen — und eignet sich für Premium-Lattes, Matcha-Bars und puren Ausschank. Premium ist das Allround-Arbeitstier: ausgewogene Farbe und Geschmack für Cafés, RTD-Getränke und den täglichen Menüeinsatz im großen Maßstab. Culinary behält Farbe und Körper auch neben anderen Zutaten — für Backwaren, Eis, Desserts und Nahrungsergänzung.",
            "El grado es la primera decisión y el mayor factor de precio. El matcha ceremonial se bate directamente con agua — verde vivo, naturalmente dulce, fino en el paladar — y encaja con lattes premium, barras de matcha y servicio directo. El premium es el caballo de batalla diario: color y sabor equilibrados para cafeterías, bebidas RTD y uso en carta a escala. El culinario está diseñado para mantener color y cuerpo junto a otros ingredientes — para bollería, helados, postres y suplementos.",
            "Le grade est la première décision et le principal facteur de prix. Le matcha ceremonial se fouette directement à l'eau — vert vif, naturellement doux, fin en bouche — et convient aux lattes premium, aux bars à matcha et au service pur. Le premium est le pilier du quotidien : couleur et goût équilibrés pour cafés, boissons RTD et usage à la carte à grande échelle. Le culinary est conçu pour tenir sa couleur et son corps face aux autres ingrédients — pour boulangerie, glaces, desserts et compléments.",
            "Gatunek to pierwsza decyzja i największy czynnik ceny. Matcha ceremonial ubijana jest prosto z wodą — żywa zieleń, naturalnie słodka, delikatna w smaku — i pasuje do latte premium, barów matcha i podawania na czysto. Premium to codzienny koń roboczy: zrównoważony kolor i smak do kawiarni, napojów RTD i użycia w menu na dużą skalę. Culinary stworzono, by utrzymać kolor i ciało przy innych składnikach — do wypieków, lodów, deserów i suplementów.",
            "等級是第一個決策，也是價格的最大變數。Ceremonial 抹茶直接以水點茶——鮮綠、自然回甘、口感細緻——適合高級拿鐵、抹茶吧與純飲。Premium 是日常主力：色澤與風味均衡，適合咖啡館、即飲飲品與規模化每日菜單。Culinary 即使搭配其他食材也能維持色澤與厚度——適合烘焙、冰淇淋、甜點與保健品。",
          ),
        ],
      },
      {
        heading: L("What drives quality — and price", "Was Qualität — und Preis — bestimmt", "Qué determina la calidad — y el precio", "Ce qui détermine la qualité — et le prix", "Co decyduje o jakości — i cenie", "決定品質與價格的因素"),
        body: [
          L(
            "Matcha is shade-grown: the plants are covered for weeks before harvest, which raises chlorophyll and amino acids and builds the deep colour and umami. First-harvest leaf, careful de-veining and slow stone-milling all lift quality and cost. Origin matters too — Japanese gardens (Uji, Kagoshima, Nishio) command a premium; other origins offer value at volume. A good supplier is transparent about all of this, per batch.",
            "Matcha wird schattengezogen: Die Pflanzen werden vor der Ernte wochenlang beschattet, was Chlorophyll und Aminosäuren erhöht und die tiefe Farbe und das Umami aufbaut. Erstpflückung, sorgfältiges Entstielen und langsames Steinmahlen steigern Qualität und Kosten. Auch der Ursprung zählt — japanische Gärten (Uji, Kagoshima, Nishio) haben einen Aufpreis; andere Ursprünge bieten Wert bei Volumen. Ein guter Lieferant ist darüber transparent, pro Charge.",
            "El matcha se cultiva a la sombra: las plantas se cubren durante semanas antes de la cosecha, lo que eleva la clorofila y los aminoácidos y construye el color profundo y el umami. La hoja de primera cosecha, el desvenado cuidadoso y la molienda lenta en piedra elevan la calidad y el coste. El origen también importa — los jardines japoneses (Uji, Kagoshima, Nishio) tienen una prima; otros orígenes ofrecen valor a volumen. Un buen proveedor es transparente sobre todo esto, por lote.",
            "Le matcha est cultivé à l'ombre : les plants sont couverts pendant des semaines avant la récolte, ce qui augmente la chlorophylle et les acides aminés et construit la couleur profonde et l'umami. La feuille de première récolte, l'épépinage soigneux et le broyage lent à la meule de pierre élèvent la qualité et le coût. L'origine compte aussi — les jardins japonais (Uji, Kagoshima, Nishio) se paient une prime ; d'autres origines offrent de la valeur au volume. Un bon fournisseur est transparent sur tout cela, par lot.",
            "Matcha jest uprawiana w cieniu: rośliny są okrywane przez tygodnie przed zbiorem, co podnosi chlorofil i aminokwasy oraz buduje głęboki kolor i umami. Liść z pierwszego zbioru, staranne odżyłowanie i powolne mielenie w kamieniu podnoszą jakość i koszt. Pochodzenie też ma znaczenie — japońskie ogrody (Uji, Kagoshima, Nishio) mają wyższą cenę; inne źródła oferują wartość przy dużych ilościach. Dobry dostawca jest w tym przejrzysty, dla każdej partii.",
            "抹茶採遮蔭栽培：植株在採收前覆蓋數週，提升葉綠素與胺基酸，形成深綠色澤與甘味。首採茶、細心去梗與緩慢石磨都能提升品質與成本。產地同樣重要——日本茶園（宇治、鹿兒島、西尾）價格較高；其他產地則在量產上具性價比。好的供應商會逐批對此保持透明。",
          ),
        ],
      },
      {
        heading: L("MOQ, lead times and incoterms", "MOQ, Lieferzeiten und Incoterms", "MOQ, plazos e incoterms", "MOQ, délais et incoterms", "MOQ, terminy i incoterms", "起訂量、交期與貿易條件"),
        body: [
          L(
            "Most B2B matcha ships from a 25 kg minimum up to full-container volumes, with samples available first so you can approve the material before a bulk order. Typical lead times run 2–4 weeks depending on grade, packaging and route. Incoterms are usually FOB, CIF or DDP — agree these up front, along with packaging (1 kg foil up to 25 kg cartons) and shelf-life handling.",
            "Der meiste B2B-Matcha wird ab 25 kg Mindestmenge bis zu ganzen Containern versandt, wobei zuerst Muster verfügbar sind, damit Sie das Material vor einer Großbestellung freigeben können. Typische Lieferzeiten liegen bei 2–4 Wochen, je nach Grad, Verpackung und Route. Incoterms sind meist FOB, CIF oder DDP — vereinbaren Sie diese im Voraus, ebenso Verpackung (1-kg-Folie bis 25-kg-Kartons) und Haltbarkeit.",
            "La mayoría del matcha B2B se envía desde un mínimo de 25 kg hasta volúmenes de contenedor completo, con muestras disponibles primero para que apruebe el material antes de un pedido a granel. Los plazos típicos van de 2 a 4 semanas según el grado, el envasado y la ruta. Los incoterms suelen ser FOB, CIF o DDP — acuérdelos por adelantado, junto con el envasado (papel de aluminio de 1 kg hasta cajas de 25 kg) y la gestión de la caducidad.",
            "La plupart du matcha B2B est expédié à partir d'un minimum de 25 kg jusqu'à des volumes de conteneur complet, avec des échantillons disponibles au préalable afin d'approuver la matière avant une commande en vrac. Les délais typiques sont de 2 à 4 semaines selon le grade, l'emballage et la route. Les incoterms sont généralement FOB, CIF ou DDP — convenez-en à l'avance, ainsi que l'emballage (film de 1 kg jusqu'aux cartons de 25 kg) et la gestion de la DLUO.",
            "Większość matchy B2B wysyłana jest od minimum 25 kg do pełnych kontenerów, z próbkami dostępnymi najpierw, aby zatwierdzić materiał przed zamówieniem hurtowym. Typowe terminy to 2–4 tygodnie w zależności od gatunku, opakowania i trasy. Incoterms to zwykle FOB, CIF lub DDP — ustal je z góry, wraz z opakowaniem (folia 1 kg do kartonów 25 kg) i obsługą terminu przydatności.",
            "多數 B2B 抹茶自 25 公斤起訂，至整櫃出貨，並可先提供樣品，讓您在下大宗訂單前確認材料。交期通常為 2–4 週，視等級、包裝與航線而定。貿易條件多為 FOB、CIF 或 DDP——請事先議定，並確認包裝（1 公斤鋁袋至 25 公斤紙箱）與保存期限處理。",
          ),
        ],
      },
      {
        heading: L("Certifications and documentation", "Zertifikate und Dokumentation", "Certificaciones y documentación", "Certifications et documentation", "Certyfikaty i dokumentacja", "認證與文件"),
        body: [
          L(
            "For food-grade matcha, expect organic certification where relevant — JAS (Japan), EU Organic and USDA Organic — plus food-safety systems such as HACCP and FSSC 22000. Every batch should ship with a Certificate of Analysis covering pesticide residue, heavy metals, microbiology and radiation. We add a Verification Record per batch so buyers and their auditors have the paperwork before they ask.",
            "Bei lebensmitteltauglichem Matcha ist eine Bio-Zertifizierung zu erwarten, wo relevant — JAS (Japan), EU-Bio und USDA-Bio — plus Lebensmittelsicherheitssysteme wie HACCP und FSSC 22000. Jede Charge sollte mit einem Analysenzertifikat versandt werden, das Pestizidrückstände, Schwermetalle, Mikrobiologie und Radioaktivität abdeckt. Wir fügen pro Charge einen Verification Record hinzu, damit Käufer und ihre Auditoren die Unterlagen haben, bevor sie fragen.",
            "Para matcha de grado alimentario, espere certificación ecológica cuando corresponda — JAS (Japón), EU Orgánico y USDA Orgánico — más sistemas de seguridad alimentaria como HACCP y FSSC 22000. Cada lote debe enviarse con un Certificado de Análisis que cubra residuos de pesticidas, metales pesados, microbiología y radiación. Añadimos un Verification Record por lote para que los compradores y sus auditores tengan la documentación antes de pedirla.",
            "Pour un matcha de qualité alimentaire, attendez-vous à une certification bio le cas échéant — JAS (Japon), bio UE et USDA bio — ainsi qu'à des systèmes de sécurité alimentaire comme HACCP et FSSC 22000. Chaque lot doit être expédié avec un certificat d'analyse couvrant les résidus de pesticides, les métaux lourds, la microbiologie et la radioactivité. Nous ajoutons un Verification Record par lot afin que les acheteurs et leurs auditeurs aient les documents avant même de les demander.",
            "W przypadku matchy klasy spożywczej oczekuj certyfikacji ekologicznej tam, gdzie to istotne — JAS (Japonia), EU Organic i USDA Organic — oraz systemów bezpieczeństwa żywności, takich jak HACCP i FSSC 22000. Każda partia powinna być wysyłana z Certyfikatem Analizy obejmującym pozostałości pestycydów, metale ciężkie, mikrobiologię i promieniowanie. Dodajemy Verification Record dla każdej partii, aby kupujący i ich audytorzy mieli dokumenty, zanim o nie poproszą.",
            "食品級抹茶通常應具備相關有機認證——JAS（日本）、歐盟有機與 USDA 有機——以及 HACCP、FSSC 22000 等食品安全系統。每批都應附分析證明（COA），涵蓋農藥殘留、重金屬、微生物與輻射。我們為每批加上 Verification Record，讓買家與其稽核員在提出要求前就已備妥文件。",
          ),
        ],
      },
      {
        heading: L("How to vet a matcha supplier", "So prüfen Sie einen Matcha-Lieferanten", "Cómo evaluar a un proveedor de matcha", "Comment évaluer un fournisseur de matcha", "Jak ocenić dostawcę matchy", "如何評估抹茶供應商"),
        body: [
          L(
            "Ask five questions. Can they name the origin and show it? Do they lab-test every batch and share the COA? Can they hold a consistent spec across repeat orders? What are the real MOQ, lead time and incoterms? And is there a person you can reach in your timezone? A supplier who answers all five with documentation — not adjectives — is one you can build on.",
            "Stellen Sie fünf Fragen. Können sie den Ursprung nennen und zeigen? Prüfen sie jede Charge im Labor und teilen das COA? Können sie über Folgeaufträge hinweg eine konstante Spezifikation halten? Wie lauten die echten MOQ, Lieferzeit und Incoterms? Und gibt es eine Person, die Sie in Ihrer Zeitzone erreichen? Ein Lieferant, der alle fünf mit Dokumentation beantwortet — nicht mit Adjektiven — ist einer, auf dem Sie aufbauen können.",
            "Haga cinco preguntas. ¿Pueden nombrar el origen y mostrarlo? ¿Analizan cada lote en laboratorio y comparten el COA? ¿Pueden mantener una especificación constante en pedidos repetidos? ¿Cuáles son el MOQ, el plazo y los incoterms reales? ¿Y hay una persona a la que pueda contactar en su zona horaria? Un proveedor que responde a las cinco con documentación — no con adjetivos — es uno sobre el que puede construir.",
            "Posez cinq questions. Peuvent-ils nommer l'origine et la montrer ? Analysent-ils chaque lot en laboratoire et partagent-ils le COA ? Peuvent-ils tenir une spécification constante sur des commandes répétées ? Quels sont les vrais MOQ, délai et incoterms ? Et y a-t-il une personne joignable dans votre fuseau horaire ? Un fournisseur qui répond aux cinq avec des documents — pas des adjectifs — est un fournisseur sur lequel bâtir.",
            "Zadaj pięć pytań. Czy potrafią wskazać pochodzenie i je pokazać? Czy badają laboratoryjnie każdą partię i udostępniają COA? Czy potrafią utrzymać stałą specyfikację przy kolejnych zamówieniach? Jakie są rzeczywiste MOQ, termin i incoterms? I czy jest osoba, z którą skontaktujesz się w swojej strefie czasowej? Dostawca, który odpowiada na wszystkie pięć dokumentami — nie przymiotnikami — to ten, na którym można budować.",
            "問五個問題。他們能否指出並展示產地？是否逐批做實驗室檢驗並提供 COA？能否在重複訂單間維持一致規格？真實的起訂量、交期與貿易條件為何？以及，是否有能在你時區聯繫到的人？能以文件——而非形容詞——回答這五點的供應商，才值得長期合作。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: L("MOQ", "MOQ", "MOQ", "MOQ", "MOQ", "起訂量"), value: L("25 kg → full container", "25 kg → ganzer Container", "25 kg → contenedor completo", "25 kg → conteneur complet", "25 kg → pełny kontener", "25 公斤 → 整櫃") },
      { label: L("Lead time", "Lieferzeit", "Plazo", "Délai", "Termin", "交期"), value: L("2–4 weeks", "2–4 Wochen", "2–4 semanas", "2–4 semaines", "2–4 tygodnie", "2–4 週") },
      { label: L("Incoterms", "Incoterms", "Incoterms", "Incoterms", "Incoterms", "貿易條件"), value: L("FOB / CIF / DDP", "FOB / CIF / DDP", "FOB / CIF / DDP", "FOB / CIF / DDP", "FOB / CIF / DDP", "FOB / CIF / DDP") },
      { label: L("Grades", "Grade", "Grados", "Grades", "Gatunki", "等級"), value: L("Ceremonial · Premium · Culinary", "Ceremonial · Premium · Culinary", "Ceremonial · Premium · Culinary", "Ceremonial · Premium · Culinary", "Ceremonial · Premium · Culinary", "Ceremonial · Premium · Culinary") },
      { label: L("Certifications", "Zertifikate", "Certificaciones", "Certifications", "Certyfikaty", "認證"), value: L("JAS, EU & USDA Organic; HACCP; FSSC 22000", "JAS, EU- & USDA-Bio; HACCP; FSSC 22000", "JAS, EU y USDA Orgánico; HACCP; FSSC 22000", "JAS, bio UE & USDA ; HACCP ; FSSC 22000", "JAS, EU i USDA Organic; HACCP; FSSC 22000", "JAS、歐盟與 USDA 有機；HACCP；FSSC 22000") },
    ],
    faqs: [
      {
        q: L("What is the minimum order for wholesale matcha?", "Was ist die Mindestbestellmenge für Großhandels-Matcha?", "¿Cuál es el pedido mínimo de matcha al por mayor?", "Quelle est la commande minimale pour le matcha en gros ?", "Jakie jest minimalne zamówienie matchy hurtowej?", "抹茶批發的最低訂購量是多少？"),
        a: L("From 25 kg, up to full-container volumes. Sample quantities can be arranged first so you can confirm the material before a bulk order.", "Ab 25 kg, bis zu ganzen Containern. Mustermengen können zuerst arrangiert werden, damit Sie das Material vor einer Großbestellung bestätigen können.", "Desde 25 kg, hasta volúmenes de contenedor completo. Se pueden organizar cantidades de muestra primero para confirmar el material antes de un pedido a granel.", "À partir de 25 kg, jusqu'à des volumes de conteneur complet. Des quantités d'échantillon peuvent être organisées au préalable pour confirmer la matière avant une commande en vrac.", "Od 25 kg, do pełnych kontenerów. Można najpierw zorganizować ilości próbne, aby potwierdzić materiał przed zamówieniem hurtowym.", "從 25 公斤起，至整櫃。可先安排樣品數量，讓您在下大宗訂單前確認材料。"),
      },
      {
        q: L("Which matcha grade should I buy?", "Welchen Matcha-Grad sollte ich kaufen?", "¿Qué grado de matcha debo comprar?", "Quel grade de matcha dois-je acheter ?", "Który gatunek matchy wybrać?", "我該購買哪個抹茶等級？"),
        a: L("Ceremonial for premium lattes and straight service; premium for everyday café and RTD use at scale; culinary for bakery, desserts and supplements where it sits alongside other ingredients.", "Ceremonial für Premium-Lattes und puren Ausschank; Premium für den täglichen Café- und RTD-Einsatz im großen Maßstab; Culinary für Backwaren, Desserts und Nahrungsergänzung, wo es neben anderen Zutaten steht.", "Ceremonial para lattes premium y servicio directo; premium para uso diario en cafetería y RTD a escala; culinario para bollería, postres y suplementos donde acompaña a otros ingredientes.", "Ceremonial pour les lattes premium et le service pur ; premium pour l'usage quotidien en café et RTD à grande échelle ; culinary pour boulangerie, desserts et compléments où il côtoie d'autres ingrédients.", "Ceremonial do latte premium i podawania na czysto; premium do codziennego użytku w kawiarni i RTD na dużą skalę; culinary do wypieków, deserów i suplementów, gdzie towarzyszy innym składnikom.", "Ceremonial 適合高級拿鐵與純飲；premium 適合規模化的日常咖啡館與即飲；culinary 適合與其他食材並用的烘焙、甜點與保健品。"),
      },
      {
        q: L("Is your matcha organic-certified?", "Ist Ihr Matcha bio-zertifiziert?", "¿Su matcha tiene certificación ecológica?", "Votre matcha est-il certifié bio ?", "Czy wasza matcha ma certyfikat ekologiczny?", "你們的抹茶有有機認證嗎？"),
        a: L("Organic matcha is available with JAS, EU Organic and USDA Organic certification, alongside HACCP and FSSC 22000 food-safety systems. Every batch ships with a Certificate of Analysis and a Verification Record.", "Bio-Matcha ist mit JAS-, EU-Bio- und USDA-Bio-Zertifizierung erhältlich, zusammen mit HACCP- und FSSC-22000-Lebensmittelsicherheitssystemen. Jede Charge wird mit einem Analysenzertifikat und einem Verification Record versandt.", "Hay matcha ecológico disponible con certificación JAS, EU Orgánico y USDA Orgánico, junto con sistemas de seguridad alimentaria HACCP y FSSC 22000. Cada lote se envía con un Certificado de Análisis y un Verification Record.", "Le matcha bio est disponible avec les certifications JAS, bio UE et USDA bio, ainsi que les systèmes de sécurité alimentaire HACCP et FSSC 22000. Chaque lot est expédié avec un certificat d'analyse et un Verification Record.", "Matcha ekologiczna jest dostępna z certyfikatami JAS, EU Organic i USDA Organic, wraz z systemami bezpieczeństwa żywności HACCP i FSSC 22000. Każda partia jest wysyłana z Certyfikatem Analizy i Verification Record.", "有機抹茶可提供 JAS、歐盟有機與 USDA 有機認證，並搭配 HACCP 與 FSSC 22000 食品安全系統。每批皆附分析證明（COA）與 Verification Record。"),
      },
      {
        q: L("Can I get a sample before ordering?", "Kann ich vor der Bestellung ein Muster erhalten?", "¿Puedo obtener una muestra antes de pedir?", "Puis-je obtenir un échantillon avant de commander ?", "Czy mogę otrzymać próbkę przed zamówieniem?", "下單前可以先索取樣品嗎？"),
        a: L("Yes. We sample and verify first — you taste, test and approve the material before anything scales to a bulk order.", "Ja. Wir bemustern und verifizieren zuerst — Sie verkosten, testen und geben das Material frei, bevor etwas zu einer Großbestellung skaliert.", "Sí. Muestreamos y verificamos primero — usted cata, analiza y aprueba el material antes de que nada escale a un pedido a granel.", "Oui. Nous échantillonnons et vérifions d'abord — vous goûtez, testez et approuvez la matière avant toute montée en commande en vrac.", "Tak. Najpierw próbkujemy i weryfikujemy — degustujesz, testujesz i zatwierdzasz materiał, zanim cokolwiek przejdzie do zamówienia hurtowego.", "可以。我們先取樣並驗證——由您品嚐、檢測並核准材料，任何大宗訂單之前皆如此。"),
      },
    ],
    relatedProducts: ["matcha", "hojicha"],
  },

  {
    slug: "ceremonial-vs-premium-vs-culinary-matcha",
    date: "2026-07-29",
    author: "Lucinda",
    readingMins: 4,
    hero: "/products/matcha.jpg",
    heroAlt: L(
      "Fine green matcha powder, three grades side by side",
      "Feines grünes Matcha-Pulver, drei Grade nebeneinander",
      "Matcha en polvo verde fino, tres grados uno al lado del otro",
      "Poudre de matcha verte fine, trois grades côte à côte",
      "Drobny zielony proszek matcha, trzy gatunki obok siebie",
      "細緻的綠色抹茶粉，三種等級並列",
    ),
    category: L("Guide", "Ratgeber", "Guía", "Guide", "Przewodnik", "指南"),
    authorRole: L("Quality control", "Qualitätskontrolle", "Control de calidad", "Contrôle qualité", "Kontrola jakości", "品質管制"),
    title: L(
      "Ceremonial vs premium vs culinary matcha: which grade to buy",
      "Ceremonial, Premium oder Culinary: welchen Matcha-Grad kaufen?",
      "Matcha ceremonial, premium o culinario: qué grado comprar",
      "Matcha ceremonial, premium ou culinary : quel grade acheter",
      "Matcha ceremonial, premium czy culinary: który gatunek kupić",
      "Ceremonial、premium 或 culinary 抹茶：該買哪個等級",
    ),
    metaTitle: L(
      "Ceremonial vs Premium vs Culinary Matcha — Which Grade to Buy",
      "Ceremonial vs. Premium vs. Culinary Matcha — welcher Grad?",
      "Matcha Ceremonial vs Premium vs Culinario — Qué Grado Comprar",
      "Matcha Ceremonial vs Premium vs Culinary — Quel Grade Acheter",
      "Matcha Ceremonial vs Premium vs Culinary — Który Gatunek",
      "Ceremonial、Premium 與 Culinary 抹茶——該買哪個等級",
    ),
    metaDescription: L(
      "The difference between ceremonial, premium and culinary matcha — colour, taste, use and price — and how to pick the right grade for lattes, RTD, bakery or supplements.",
      "Der Unterschied zwischen Ceremonial-, Premium- und Culinary-Matcha — Farbe, Geschmack, Verwendung und Preis — und wie Sie den richtigen Grad für Lattes, RTD, Backwaren oder Nahrungsergänzung wählen.",
      "La diferencia entre matcha ceremonial, premium y culinario — color, sabor, uso y precio — y cómo elegir el grado adecuado para lattes, RTD, bollería o suplementos.",
      "La différence entre matcha ceremonial, premium et culinary — couleur, goût, usage et prix — et comment choisir le bon grade pour lattes, RTD, boulangerie ou compléments.",
      "Różnica między matchą ceremonial, premium i culinary — kolor, smak, zastosowanie i cena — oraz jak wybrać właściwy gatunek do latte, RTD, wypieków lub suplementów.",
      "Ceremonial、premium 與 culinary 抹茶的差異——色澤、風味、用途與價格——以及如何為拿鐵、即飲、烘焙或保健品選擇正確等級。",
    ),
    dek: L(
      "The three grades explained in plain terms, with the applications each is built for — so you buy the right matcha, not the most expensive.",
      "Die drei Grade einfach erklärt, mit den Anwendungen, für die jeder gemacht ist — damit Sie den richtigen Matcha kaufen, nicht den teuersten.",
      "Los tres grados explicados con claridad, con las aplicaciones para las que cada uno está pensado — para que compre el matcha adecuado, no el más caro.",
      "Les trois grades expliqués simplement, avec les usages pour lesquels chacun est conçu — pour acheter le bon matcha, pas le plus cher.",
      "Trzy gatunki wyjaśnione prosto, z zastosowaniami, do których każdy jest stworzony — abyś kupił właściwą matchę, a nie najdroższą.",
      "以淺白方式說明三種等級，以及各自最適合的用途——讓你買對抹茶，而非最貴的抹茶。",
    ),
    lede: L(
      "Ceremonial, premium and culinary aren't so much quality rankings as fit-for-purpose tiers. Ceremonial is for drinking matcha straight; premium is the everyday café and RTD grade; culinary is built to hold up when blended with other ingredients. Choose by application, not by prestige.",
      "Ceremonial, Premium und Culinary sind weniger Qualitätsränge als vielmehr Eignungsstufen. Ceremonial ist zum puren Trinken; Premium ist der Alltagsgrad für Café und RTD; Culinary ist dafür gemacht, sich beim Mischen mit anderen Zutaten zu behaupten. Wählen Sie nach Anwendung, nicht nach Prestige.",
      "Ceremonial, premium y culinario no son tanto rangos de calidad como niveles según el uso. El ceremonial es para beber matcha solo; el premium es el grado diario de cafetería y RTD; el culinario está hecho para resistir al mezclarse con otros ingredientes. Elija según la aplicación, no según el prestigio.",
      "Ceremonial, premium et culinary sont moins des rangs de qualité que des niveaux adaptés à l'usage. Le ceremonial est pour boire le matcha pur ; le premium est le grade quotidien café et RTD ; le culinary est conçu pour tenir mélangé à d'autres ingrédients. Choisissez selon l'usage, pas selon le prestige.",
      "Ceremonial, premium i culinary to nie tyle rangi jakości, co poziomy dopasowane do zastosowania. Ceremonial jest do picia matchy na czysto; premium to codzienny gatunek do kawiarni i RTD; culinary stworzono, by wytrzymać zmieszany z innymi składnikami. Wybieraj według zastosowania, nie prestiżu.",
      "Ceremonial、premium 與 culinary 與其說是品質排名，不如說是依用途分級。Ceremonial 適合純飲；premium 是咖啡館與即飲的日常等級；culinary 則能在與其他食材混合時維持表現。依用途而非名氣來選擇。",
    ),
    sections: [
      {
        heading: L("What defines each grade", "Was jeden Grad ausmacht", "Qué define a cada grado", "Ce qui définit chaque grade", "Co definiuje każdy gatunek", "各等級的定義"),
        body: [
          L(
            "Ceremonial comes from the youngest, first-harvest leaves, stone-milled to a fine, bright-green powder that is naturally sweet and low in bitterness. Premium uses slightly later leaf for a balanced, versatile cup. Culinary is a robust grade with a stronger, more astringent profile and deeper colour stability that survives heat, milk and sugar.",
            "Ceremonial stammt aus den jüngsten Blättern der ersten Ernte, steingemahlen zu einem feinen, leuchtend grünen Pulver, das natürlich süß und wenig bitter ist. Premium verwendet etwas späteres Blatt für eine ausgewogene, vielseitige Tasse. Culinary ist ein robuster Grad mit kräftigerem, herberem Profil und stabilerer Farbe, die Hitze, Milch und Zucker übersteht.",
            "El ceremonial proviene de las hojas más jóvenes de la primera cosecha, molidas en piedra hasta un polvo fino y verde brillante, naturalmente dulce y poco amargo. El premium usa hoja algo más tardía para una taza equilibrada y versátil. El culinario es un grado robusto, de perfil más fuerte y astringente y mayor estabilidad de color, que resiste el calor, la leche y el azúcar.",
            "Le ceremonial provient des feuilles les plus jeunes de la première récolte, broyées à la meule en une poudre fine et vert vif, naturellement douce et peu amère. Le premium utilise une feuille un peu plus tardive pour une tasse équilibrée et polyvalente. Le culinary est un grade robuste, au profil plus fort et astringent et à la couleur plus stable, qui résiste à la chaleur, au lait et au sucre.",
            "Ceremonial pochodzi z najmłodszych liści pierwszego zbioru, mielonych w kamieniu na drobny, jasnozielony proszek, naturalnie słodki i mało gorzki. Premium wykorzystuje nieco późniejszy liść dla zrównoważonej, wszechstronnej filiżanki. Culinary to solidny gatunek o mocniejszym, bardziej cierpkim profilu i większej stabilności koloru, który znosi ciepło, mleko i cukier.",
            "Ceremonial 取自首採最嫩的葉片，石磨成細緻、鮮綠的粉末，自然回甘、苦味低。Premium 使用略晚的茶葉，帶來均衡、百搭的一杯。Culinary 是強韌的等級，風味更濃、澀感更明顯，色澤更穩定，能承受熱度、牛奶與糖。",
          ),
        ],
      },
      {
        heading: L("Match the grade to the application", "Den Grad an die Anwendung anpassen", "Adapte el grado a la aplicación", "Adapter le grade à l'usage", "Dopasuj gatunek do zastosowania", "依用途搭配等級"),
        body: [
          L(
            "Serve ceremonial where matcha is the star — whisked lattes, matcha bars, straight service. Reach for premium as the workhorse across a busy café menu and RTD bottling, where cost and consistency both matter. Use culinary in bakery, ice cream, desserts and supplements, where it competes with other flavours and needs to keep its colour.",
            "Servieren Sie Ceremonial dort, wo Matcha der Star ist — aufgeschlagene Lattes, Matcha-Bars, purer Ausschank. Greifen Sie zu Premium als Arbeitstier über eine belebte Café-Karte und RTD-Abfüllung, wo Kosten und Konstanz zählen. Setzen Sie Culinary in Backwaren, Eis, Desserts und Nahrungsergänzung ein, wo es mit anderen Aromen konkurriert und seine Farbe halten muss.",
            "Sirva ceremonial donde el matcha sea el protagonista — lattes batidos, barras de matcha, servicio directo. Recurra al premium como caballo de batalla en una carta de cafetería con volumen y en el embotellado RTD, donde importan el coste y la consistencia. Use culinario en bollería, helados, postres y suplementos, donde compite con otros sabores y debe conservar el color.",
            "Servez le ceremonial là où le matcha est la vedette — lattes fouettés, bars à matcha, service pur. Optez pour le premium comme pilier d'une carte de café chargée et de l'embouteillage RTD, où le coût et la régularité comptent. Utilisez le culinary en boulangerie, glaces, desserts et compléments, où il rivalise avec d'autres saveurs et doit garder sa couleur.",
            "Podawaj ceremonial tam, gdzie matcha jest gwiazdą — ubijane latte, bary matcha, podawanie na czysto. Sięgnij po premium jako konia roboczego w ruchliwym menu kawiarni i przy butelkowaniu RTD, gdzie liczą się koszt i spójność. Używaj culinary w wypiekach, lodach, deserach i suplementach, gdzie konkuruje z innymi smakami i musi zachować kolor.",
            "在抹茶為主角之處使用 ceremonial——手打拿鐵、抹茶吧、純飲。在繁忙的咖啡館菜單與即飲裝瓶中，以 premium 作為主力，兼顧成本與一致性。在烘焙、冰淇淋、甜點與保健品中使用 culinary，因為它需與其他風味並存並維持色澤。",
          ),
        ],
      },
      {
        heading: L("Don't overpay — or underspec", "Nicht zu viel zahlen — und nicht unterspezifizieren", "No pague de más — ni especifique de menos", "Ne payez pas trop — ni ne sous-spécifiez", "Nie przepłacaj — ani nie zaniżaj specyfikacji", "別多花錢，也別規格不足"),
        body: [
          L(
            "Paying ceremonial prices for a muffin wastes money; using culinary in a signature latte disappoints customers. The right move is to spec each product line to its grade, then hold that spec across repeat orders. A supplier who can guarantee a consistent grade batch to batch matters more than the label on the tin.",
            "Ceremonial-Preise für einen Muffin zu zahlen ist Geldverschwendung; Culinary in einem Signature-Latte enttäuscht Gäste. Richtig ist, jede Produktlinie auf ihren Grad zu spezifizieren und diese Spezifikation über Folgeaufträge zu halten. Ein Lieferant, der einen konstanten Grad von Charge zu Charge garantiert, zählt mehr als das Etikett auf der Dose.",
            "Pagar precios de ceremonial por un muffin es malgastar dinero; usar culinario en un latte insignia decepciona a los clientes. Lo correcto es especificar cada línea de producto según su grado y mantener esa especificación en pedidos repetidos. Un proveedor que garantice un grado constante de lote en lote importa más que la etiqueta de la lata.",
            "Payer un prix ceremonial pour un muffin est du gaspillage ; utiliser du culinary dans un latte signature déçoit les clients. La bonne approche est de spécifier chaque gamme selon son grade, puis de tenir cette spécification sur les commandes répétées. Un fournisseur capable de garantir un grade constant d'un lot à l'autre compte plus que l'étiquette sur la boîte.",
            "Płacenie cen ceremonial za muffinkę to marnotrawstwo; użycie culinary w flagowym latte rozczarowuje klientów. Właściwym ruchem jest wyspecyfikowanie każdej linii produktów według jej gatunku i utrzymanie tej specyfikacji przy kolejnych zamówieniach. Dostawca, który gwarantuje stały gatunek od partii do partii, znaczy więcej niż etykieta na puszce.",
            "為一個馬芬付 ceremonial 的價格是浪費；在招牌拿鐵裡用 culinary 會讓顧客失望。正確做法是為每條產品線指定對應等級，並在重複訂單間維持該規格。能保證逐批等級一致的供應商，遠比罐上的標籤更重要。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: L("Ceremonial", "Ceremonial", "Ceremonial", "Ceremonial", "Ceremonial", "Ceremonial"), value: L("Lattes, matcha bars, straight service", "Lattes, Matcha-Bars, purer Ausschank", "Lattes, barras de matcha, servicio directo", "Lattes, bars à matcha, service pur", "Latte, bary matcha, podawanie na czysto", "拿鐵、抹茶吧、純飲") },
      { label: L("Premium", "Premium", "Premium", "Premium", "Premium", "Premium"), value: L("Everyday café menu, RTD drinks", "Alltags-Café-Karte, RTD-Getränke", "Carta diaria de cafetería, bebidas RTD", "Carte de café quotidienne, boissons RTD", "Codzienne menu kawiarni, napoje RTD", "日常咖啡館菜單、即飲飲品") },
      { label: L("Culinary", "Culinary", "Culinario", "Culinary", "Culinary", "Culinary"), value: L("Bakery, ice cream, desserts, supplements", "Backwaren, Eis, Desserts, Nahrungsergänzung", "Bollería, helados, postres, suplementos", "Boulangerie, glaces, desserts, compléments", "Wypieki, lody, desery, suplementy", "烘焙、冰淇淋、甜點、保健品") },
    ],
    faqs: [
      {
        q: L("Is ceremonial matcha always better?", "Ist Ceremonial-Matcha immer besser?", "¿El matcha ceremonial es siempre mejor?", "Le matcha ceremonial est-il toujours meilleur ?", "Czy matcha ceremonial jest zawsze lepsza?", "Ceremonial 抹茶一定比較好嗎？"),
        a: L(
          "No — it is optimised for drinking straight. In a baked good or a sweetened RTD, a culinary or premium grade often performs better and costs less.",
          "Nein — er ist für den puren Genuss optimiert. In Backwaren oder einem gesüßten RTD schneidet ein Culinary- oder Premium-Grad oft besser ab und kostet weniger.",
          "No — está optimizado para beberse solo. En un producto horneado o un RTD azucarado, un grado culinario o premium suele rendir mejor y costar menos.",
          "Non — il est optimisé pour être bu pur. Dans une pâtisserie ou un RTD sucré, un grade culinary ou premium est souvent plus performant et moins cher.",
          "Nie — jest zoptymalizowany do picia na czysto. W wypieku lub słodzonym RTD gatunek culinary lub premium często sprawdza się lepiej i kosztuje mniej.",
          "不一定——它是為純飲最佳化的。在烘焙品或加糖的即飲飲品中，culinary 或 premium 等級往往表現更好、成本更低。",
        ),
      },
      {
        q: L("Can I use one grade across my whole range?", "Kann ich einen Grad für mein ganzes Sortiment verwenden?", "¿Puedo usar un solo grado en toda mi gama?", "Puis-je utiliser un seul grade sur toute ma gamme ?", "Czy mogę użyć jednego gatunku w całej ofercie?", "我能在整個產品線只用一個等級嗎？"),
        a: L(
          "You can, but you will compromise somewhere. Most buyers spec premium as a default and add ceremonial for hero drinks and culinary for food applications.",
          "Können Sie, aber Sie machen irgendwo Abstriche. Die meisten Käufer spezifizieren Premium als Standard und ergänzen Ceremonial für Signature-Drinks und Culinary für Lebensmittelanwendungen.",
          "Puede, pero comprometerá algo. La mayoría de los compradores especifican premium por defecto y añaden ceremonial para bebidas insignia y culinario para aplicaciones alimentarias.",
          "Oui, mais vous ferez un compromis quelque part. La plupart des acheteurs spécifient le premium par défaut et ajoutent le ceremonial pour les boissons phares et le culinary pour les applications alimentaires.",
          "Możesz, ale gdzieś pójdziesz na kompromis. Większość kupujących ustawia premium jako domyślny i dodaje ceremonial do flagowych napojów oraz culinary do zastosowań spożywczych.",
          "可以，但總會在某處妥協。多數買家以 premium 為預設，並為招牌飲品加入 ceremonial、為食品應用加入 culinary。",
        ),
      },
    ],
    relatedProducts: ["matcha"],
  },

  {
    slug: "how-to-judge-matcha-quality",
    date: "2026-07-29",
    author: "Lucinda",
    readingMins: 4,
    hero: "/photos/grading.jpg",
    heroAlt: L(
      "Grading and quality control of matcha powder",
      "Einstufung und Qualitätskontrolle von Matcha-Pulver",
      "Clasificación y control de calidad del matcha en polvo",
      "Classement et contrôle qualité de la poudre de matcha",
      "Klasyfikacja i kontrola jakości proszku matcha",
      "抹茶粉的分級與品質管制",
    ),
    category: L("Guide", "Ratgeber", "Guía", "Guide", "Przewodnik", "指南"),
    authorRole: L("Quality control", "Qualitätskontrolle", "Control de calidad", "Contrôle qualité", "Kontrola jakości", "品質管制"),
    title: L(
      "How to judge matcha quality: colour, texture and aroma",
      "Matcha-Qualität beurteilen: Farbe, Textur und Aroma",
      "Cómo evaluar la calidad del matcha: color, textura y aroma",
      "Comment juger la qualité du matcha : couleur, texture et arôme",
      "Jak ocenić jakość matchy: kolor, tekstura i aromat",
      "如何判斷抹茶品質：色澤、質地與香氣",
    ),
    metaTitle: L(
      "How to Judge Matcha Quality — Colour, Texture, Aroma & Lab Tests",
      "Matcha-Qualität beurteilen — Farbe, Textur, Aroma & Labortests",
      "Cómo Evaluar la Calidad del Matcha — Color, Textura, Aroma y Laboratorio",
      "Juger la Qualité du Matcha — Couleur, Texture, Arôme & Analyses",
      "Jak Ocenić Jakość Matchy — Kolor, Tekstura, Aromat i Badania",
      "如何判斷抹茶品質——色澤、質地、香氣與實驗室檢測",
    ),
    metaDescription: L(
      "The visual and sensory signals of good matcha — vivid colour, fine texture, fresh aroma — and why a lab report matters as much as what you can see.",
      "Die optischen und sensorischen Signale von gutem Matcha — leuchtende Farbe, feine Textur, frisches Aroma — und warum ein Laborbericht so wichtig ist wie das Sichtbare.",
      "Las señales visuales y sensoriales de un buen matcha — color vivo, textura fina, aroma fresco — y por qué un informe de laboratorio importa tanto como lo que se ve.",
      "Les signaux visuels et sensoriels d'un bon matcha — couleur vive, texture fine, arôme frais — et pourquoi un rapport de laboratoire compte autant que ce qui se voit.",
      "Wizualne i sensoryczne sygnały dobrej matchy — żywy kolor, drobna tekstura, świeży aromat — i dlaczego raport laboratoryjny liczy się tak samo jak to, co widać.",
      "優質抹茶的視覺與感官信號——鮮綠色澤、細緻質地、清新香氣——以及為何實驗室報告與肉眼所見同樣重要。",
    ),
    dek: L(
      "What to look for before you commit to a bulk order — and why the eye and nose only get you halfway.",
      "Worauf Sie vor einer Großbestellung achten sollten — und warum Auge und Nase nur die halbe Miete sind.",
      "Qué buscar antes de comprometerse con un pedido a granel — y por qué la vista y el olfato solo llegan a la mitad.",
      "Ce qu'il faut regarder avant de s'engager sur une commande en vrac — et pourquoi l'œil et le nez ne font que la moitié du chemin.",
      "Na co zwrócić uwagę przed zamówieniem hurtowym — i dlaczego oko i nos to dopiero połowa drogi.",
      "在下大宗訂單前該注意什麼——以及為何眼睛與鼻子只能帶你走一半。",
    ),
    lede: L(
      "Good matcha reads first in colour: a vivid, almost electric green signals shade-grown, first-harvest leaf. Dull, yellowish or khaki tones point to older leaf, sun exposure or oxidation. But colour, texture and aroma only tell you so much — a Certificate of Analysis confirms the rest.",
      "Guter Matcha zeigt sich zuerst in der Farbe: ein leuchtendes, fast elektrisches Grün signalisiert schattengezogenes Blatt der ersten Ernte. Stumpfe, gelbliche oder khakifarbene Töne deuten auf älteres Blatt, Sonneneinstrahlung oder Oxidation. Doch Farbe, Textur und Aroma sagen nur begrenzt aus — ein Analysenzertifikat bestätigt den Rest.",
      "Un buen matcha se lee primero en el color: un verde vivo, casi eléctrico, indica hoja de primera cosecha cultivada a la sombra. Los tonos apagados, amarillentos o caqui apuntan a hoja más vieja, exposición al sol u oxidación. Pero el color, la textura y el aroma solo dicen hasta cierto punto — un Certificado de Análisis confirma el resto.",
      "Un bon matcha se lit d'abord à la couleur : un vert vif, presque électrique, signale une feuille de première récolte cultivée à l'ombre. Des tons ternes, jaunâtres ou kaki indiquent une feuille plus vieille, une exposition au soleil ou une oxydation. Mais la couleur, la texture et l'arôme n'en disent qu'une partie — un certificat d'analyse confirme le reste.",
      "Dobra matcha najpierw czyta się w kolorze: żywa, niemal elektryczna zieleń sygnalizuje liść z pierwszego zbioru uprawiany w cieniu. Matowe, żółtawe lub khaki odcienie wskazują na starszy liść, ekspozycję na słońce lub utlenianie. Ale kolor, tekstura i aromat mówią tylko tyle — Certyfikat Analizy potwierdza resztę.",
      "優質抹茶首先反映在色澤：鮮綠、近乎electric的綠色代表遮蔭栽培的首採茶葉。暗沉、偏黃或卡其色調則暗示較老的茶葉、日照或氧化。但色澤、質地與香氣只能說明一部分——分析證明（COA）才能確認其餘。",
    ),
    sections: [
      {
        heading: L("Colour", "Farbe", "Color", "Couleur", "Kolor", "色澤"),
        body: [
          L(
            "Vivid, saturated green is the single clearest quality signal. It comes from weeks of shading before harvest, which raises chlorophyll. Yellow-green or brownish hues usually mean lower-grade or older leaf, or oxidation from poor storage. Compare samples side by side in daylight.",
            "Leuchtendes, gesättigtes Grün ist das klarste Qualitätssignal. Es entsteht durch wochenlange Beschattung vor der Ernte, die den Chlorophyllgehalt erhöht. Gelbgrüne oder bräunliche Töne bedeuten meist geringeren Grad oder älteres Blatt oder Oxidation durch schlechte Lagerung. Vergleichen Sie Muster nebeneinander bei Tageslicht.",
            "El verde vivo y saturado es la señal de calidad más clara. Proviene de semanas de sombreado antes de la cosecha, que eleva la clorofila. Los tonos verde amarillento o parduzcos suelen indicar grado inferior u hoja más vieja, u oxidación por mal almacenamiento. Compare muestras una al lado de otra a la luz del día.",
            "Le vert vif et saturé est le signal de qualité le plus clair. Il vient de semaines d'ombrage avant la récolte, qui augmente la chlorophylle. Les teintes vert-jaune ou brunâtres indiquent généralement un grade inférieur ou une feuille plus vieille, ou une oxydation due à un mauvais stockage. Comparez les échantillons côte à côte à la lumière du jour.",
            "Żywa, nasycona zieleń to najwyraźniejszy sygnał jakości. Pochodzi z tygodni cieniowania przed zbiorem, co podnosi chlorofil. Żółtozielone lub brązowawe odcienie zwykle oznaczają niższy gatunek lub starszy liść, albo utlenianie przez złe przechowywanie. Porównuj próbki obok siebie w świetle dziennym.",
            "鮮豔、飽和的綠色是最明確的品質信號，來自採收前數週的遮蔭，提升葉綠素。黃綠或偏褐的色調通常代表較低等級或較老的茶葉，或因保存不良而氧化。請在日光下並排比較樣品。",
          ),
        ],
      },
      {
        heading: L("Texture and aroma", "Textur und Aroma", "Textura y aroma", "Texture et arôme", "Tekstura i aromat", "質地與香氣"),
        body: [
          L(
            "Stone-milled matcha is fine and silky, almost like talc; gritty or coarse powder points to faster, cheaper milling. Fresh matcha smells sweet, grassy and marine; a flat, hay-like or dusty smell suggests age or heat damage. Both are quick to check on a sample.",
            "Steingemahlener Matcha ist fein und seidig, fast wie Talkum; körniges oder grobes Pulver deutet auf schnelleres, billigeres Mahlen. Frischer Matcha riecht süß, grasig und maritim; ein flacher, heuartiger oder staubiger Geruch deutet auf Alter oder Hitzeschaden. Beides lässt sich an einer Probe schnell prüfen.",
            "El matcha molido en piedra es fino y sedoso, casi como talco; un polvo áspero o grueso apunta a una molienda más rápida y barata. El matcha fresco huele dulce, herbáceo y marino; un olor plano, a heno o polvoriento sugiere edad o daño por calor. Ambos se comprueban rápido en una muestra.",
            "Le matcha broyé à la pierre est fin et soyeux, presque comme du talc ; une poudre granuleuse ou grossière indique un broyage plus rapide et moins cher. Le matcha frais sent le sucré, l'herbe et le marin ; une odeur plate, de foin ou de poussière suggère l'âge ou un dommage thermique. Les deux se vérifient vite sur un échantillon.",
            "Matcha mielona w kamieniu jest drobna i jedwabista, niemal jak talk; ziarnisty lub gruby proszek wskazuje na szybsze, tańsze mielenie. Świeża matcha pachnie słodko, trawiasto i morsko; płaski, sianowy lub kurzowy zapach sugeruje wiek lub uszkodzenie ciepłem. Oba szybko sprawdzisz na próbce.",
            "石磨抹茶細緻滑順，近乎滑石粉；粗糙或顆粒感的粉末代表較快、較廉價的研磨。新鮮抹茶帶有甘甜、草香與海潮氣息；平淡、乾草味或粉塵味則暗示陳舊或受熱損壞。兩者都能在樣品上快速檢查。",
          ),
        ],
      },
      {
        heading: L("Why the lab still matters", "Warum das Labor trotzdem zählt", "Por qué el laboratorio sigue importando", "Pourquoi le laboratoire compte quand même", "Dlaczego laboratorium wciąż się liczy", "為何實驗室仍然重要"),
        body: [
          L(
            "Colour and aroma can be cosmetic. Only a lab panel confirms what you cannot see — pesticide residue, heavy metals, microbiology and radiation. Insist on a Certificate of Analysis per batch, and a supplier who can hold the same spec order after order. That is the difference between a good sample and a reliable supply.",
            "Farbe und Aroma können kosmetisch sein. Nur ein Laborpanel bestätigt, was Sie nicht sehen — Pestizidrückstände, Schwermetalle, Mikrobiologie und Radioaktivität. Bestehen Sie auf einem Analysenzertifikat pro Charge und einem Lieferanten, der die gleiche Spezifikation Bestellung für Bestellung hält. Das ist der Unterschied zwischen einer guten Probe und einer verlässlichen Versorgung.",
            "El color y el aroma pueden ser cosméticos. Solo un panel de laboratorio confirma lo que no se ve — residuos de pesticidas, metales pesados, microbiología y radiación. Exija un Certificado de Análisis por lote y un proveedor que mantenga la misma especificación pedido tras pedido. Esa es la diferencia entre una buena muestra y un suministro fiable.",
            "La couleur et l'arôme peuvent être cosmétiques. Seul un panel de laboratoire confirme ce que vous ne voyez pas — résidus de pesticides, métaux lourds, microbiologie et radioactivité. Exigez un certificat d'analyse par lot et un fournisseur capable de tenir la même spécification commande après commande. C'est la différence entre un bon échantillon et un approvisionnement fiable.",
            "Kolor i aromat mogą być kosmetyczne. Tylko panel laboratoryjny potwierdza to, czego nie widać — pozostałości pestycydów, metale ciężkie, mikrobiologię i promieniowanie. Wymagaj Certyfikatu Analizy dla każdej partii i dostawcy, który utrzyma tę samą specyfikację zamówienie po zamówieniu. To różnica między dobrą próbką a niezawodnymi dostawami.",
            "色澤與香氣可能只是表象。唯有實驗室檢測能確認你看不見的——農藥殘留、重金屬、微生物與輻射。堅持每批附分析證明（COA），並找能逐單維持相同規格的供應商。這正是「好樣品」與「可靠供應」的差別。",
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("Does brighter green always mean better matcha?", "Bedeutet helleres Grün immer besseren Matcha?", "¿Un verde más brillante siempre significa mejor matcha?", "Un vert plus vif signifie-t-il toujours un meilleur matcha ?", "Czy jaśniejsza zieleń zawsze oznacza lepszą matchę?", "更鮮綠一定代表更好的抹茶嗎？"),
        a: L(
          "Usually, for drinking grades — it signals shade-growing and fresh, young leaf. But confirm with a taste test and a lab report; colour alone can be manipulated.",
          "Meist bei Trinkgraden — es signalisiert Schattenanbau und frisches, junges Blatt. Bestätigen Sie es aber mit Verkostung und Laborbericht; Farbe allein lässt sich manipulieren.",
          "Normalmente, en grados para beber — indica cultivo a la sombra y hoja joven y fresca. Pero confírmelo con una cata y un informe de laboratorio; el color por sí solo puede manipularse.",
          "Généralement, pour les grades à boire — cela signale la culture à l'ombre et une feuille jeune et fraîche. Mais confirmez par une dégustation et un rapport de laboratoire ; la couleur seule peut être manipulée.",
          "Zwykle w gatunkach do picia — sygnalizuje uprawę w cieniu i świeży, młody liść. Ale potwierdź degustacją i raportem laboratoryjnym; sam kolor można zmanipulować.",
          "在飲用等級通常是——它代表遮蔭栽培與新鮮嫩葉。但請以品飲與實驗室報告確認；單靠色澤可能被操縱。",
        ),
      },
      {
        q: L("How should bulk matcha be stored?", "Wie sollte Bulk-Matcha gelagert werden?", "¿Cómo debe almacenarse el matcha a granel?", "Comment stocker le matcha en vrac ?", "Jak przechowywać matchę luzem?", "大宗抹茶該如何保存？"),
        a: L(
          "Cool, dark and airtight. Matcha is sensitive to light, heat, oxygen and moisture, which fade colour and flavour. Keep it sealed until use and follow the shelf-life on the COA.",
          "Kühl, dunkel und luftdicht. Matcha ist empfindlich gegenüber Licht, Hitze, Sauerstoff und Feuchtigkeit, die Farbe und Geschmack verblassen lassen. Halten Sie ihn bis zur Verwendung verschlossen und beachten Sie die Haltbarkeit auf dem COA.",
          "Fresco, oscuro y hermético. El matcha es sensible a la luz, el calor, el oxígeno y la humedad, que apagan el color y el sabor. Manténgalo sellado hasta su uso y respete la caducidad del COA.",
          "Au frais, à l'abri de la lumière et hermétiquement. Le matcha est sensible à la lumière, la chaleur, l'oxygène et l'humidité, qui ternissent couleur et goût. Gardez-le scellé jusqu'à l'usage et suivez la DLUO du COA.",
          "Chłodno, ciemno i hermetycznie. Matcha jest wrażliwa na światło, ciepło, tlen i wilgoć, które gaszą kolor i smak. Trzymaj ją zamkniętą do użycia i przestrzegaj terminu przydatności z COA.",
          "陰涼、避光、密封。抹茶對光、熱、氧氣與濕氣敏感，會使色澤與風味流失。使用前保持密封，並遵循 COA 上的保存期限。",
        ),
      },
    ],
    relatedProducts: ["matcha"],
  },

  {
    slug: "choosing-a-matcha-origin",
    date: "2026-07-29",
    author: "Wanjin",
    readingMins: 5,
    hero: "/photos/field-sky.jpg",
    heroAlt: L(
      "Tea terraces under a working sky",
      "Teeterrassen unter einem arbeitenden Himmel",
      "Terrazas de té bajo un cielo de trabajo",
      "Terrasses de thé sous un ciel de travail",
      "Tarasy herbaciane pod roboczym niebem",
      "勞作天空下的茶園梯田",
    ),
    category: L("Origin", "Ursprung", "Origen", "Origine", "Pochodzenie", "產地"),
    authorRole: L("Supply chain & sourcing", "Lieferkette & Beschaffung", "Cadena de suministro y abastecimiento", "Chaîne d'approvisionnement & sourcing", "Łańcuch dostaw i sourcing", "供應鏈與採購"),
    title: L(
      "Choosing a matcha origin: Uji, Kagoshima, Nishio and beyond",
      "Eine Matcha-Herkunft wählen: Uji, Kagoshima, Nishio und mehr",
      "Elegir un origen de matcha: Uji, Kagoshima, Nishio y más allá",
      "Choisir une origine de matcha : Uji, Kagoshima, Nishio et au-delà",
      "Wybór pochodzenia matchy: Uji, Kagoshima, Nishio i nie tylko",
      "選擇抹茶產地：宇治、鹿兒島、西尾及其他",
    ),
    metaTitle: L(
      "Choosing a Matcha Origin — Uji, Kagoshima, Nishio & Beyond",
      "Matcha-Herkunft wählen — Uji, Kagoshima, Nishio & mehr",
      "Elegir un Origen de Matcha — Uji, Kagoshima, Nishio y Más",
      "Choisir une Origine de Matcha — Uji, Kagoshima, Nishio & Plus",
      "Wybór Pochodzenia Matchy — Uji, Kagoshima, Nishio i Więcej",
      "選擇抹茶產地——宇治、鹿兒島、西尾及其他",
    ),
    metaDescription: L(
      "How origin shapes matcha flavour, colour and price — the famous Japanese gardens, what each is known for, and where other origins offer value at volume.",
      "Wie die Herkunft Geschmack, Farbe und Preis von Matcha prägt — die berühmten japanischen Gärten, wofür jeder bekannt ist, und wo andere Herkünfte Wert bei Volumen bieten.",
      "Cómo el origen moldea el sabor, el color y el precio del matcha — los famosos jardines japoneses, por qué se conoce cada uno y dónde otros orígenes ofrecen valor a volumen.",
      "Comment l'origine façonne le goût, la couleur et le prix du matcha — les célèbres jardins japonais, ce que chacun apporte, et où d'autres origines offrent de la valeur au volume.",
      "Jak pochodzenie kształtuje smak, kolor i cenę matchy — słynne japońskie ogrody, z czego każdy słynie i gdzie inne pochodzenia oferują wartość przy dużych ilościach.",
      "產地如何形塑抹茶的風味、色澤與價格——著名的日本茶園各自的特色，以及其他產地在量產上的價值。",
    ),
    dek: L(
      "Where your matcha is grown changes how it tastes and what it costs. A short guide to the origins that matter.",
      "Wo Ihr Matcha wächst, ändert Geschmack und Preis. Ein kurzer Leitfaden zu den Herkünften, die zählen.",
      "Dónde se cultiva su matcha cambia su sabor y su coste. Una breve guía de los orígenes que importan.",
      "L'endroit où pousse votre matcha change son goût et son prix. Un court guide des origines qui comptent.",
      "To, gdzie rośnie twoja matcha, zmienia jej smak i cenę. Krótki przewodnik po pochodzeniach, które mają znaczenie.",
      "抹茶的產地會改變它的風味與價格。以下是重要產地的簡短指南。",
    ),
    lede: L(
      "Origin is to matcha what appellation is to wine. Japan's historic gardens — Uji, Kagoshima and Nishio — set the benchmark for ceremonial quality, each with its own character. Other origins, including parts of China, offer dependable quality at volume. The right choice depends on your grade, budget and scale.",
      "Herkunft ist für Matcha, was die Appellation für Wein ist. Japans historische Gärten — Uji, Kagoshima und Nishio — setzen den Maßstab für Ceremonial-Qualität, jeder mit eigenem Charakter. Andere Herkünfte, darunter Teile Chinas, bieten verlässliche Qualität bei Volumen. Die richtige Wahl hängt von Grad, Budget und Maßstab ab.",
      "El origen es al matcha lo que la denominación al vino. Los jardines históricos de Japón — Uji, Kagoshima y Nishio — marcan la referencia de la calidad ceremonial, cada uno con su carácter. Otros orígenes, incluidas partes de China, ofrecen calidad fiable a volumen. La elección correcta depende de su grado, presupuesto y escala.",
      "L'origine est au matcha ce que l'appellation est au vin. Les jardins historiques du Japon — Uji, Kagoshima et Nishio — fixent la référence de la qualité ceremonial, chacun avec son caractère. D'autres origines, dont des régions de Chine, offrent une qualité fiable au volume. Le bon choix dépend de votre grade, budget et échelle.",
      "Pochodzenie jest dla matchy tym, czym apelacja dla wina. Historyczne ogrody Japonii — Uji, Kagoshima i Nishio — wyznaczają wzorzec jakości ceremonial, każdy z własnym charakterem. Inne pochodzenia, w tym części Chin, oferują niezawodną jakość przy dużych ilościach. Właściwy wybór zależy od gatunku, budżetu i skali.",
      "產地之於抹茶，猶如產區之於葡萄酒。日本的歷史茶園——宇治、鹿兒島與西尾——為 ceremonial 品質立下標竿，各具特色。其他產地，包括中國部分地區，能在量產上提供可靠品質。正確選擇取決於你的等級、預算與規模。",
    ),
    sections: [
      {
        heading: L("Why origin matters", "Warum die Herkunft zählt", "Por qué importa el origen", "Pourquoi l'origine compte", "Dlaczego pochodzenie ma znaczenie", "為何產地重要"),
        body: [
          L(
            "Climate, soil, cultivar and harvest timing all shape the leaf before it is ever milled. Cooler regions and first-harvest leaf tend to give sweeter, more vivid matcha; warmer regions and later harvests give bolder, more astringent profiles better suited to blending. Origin is also a traceability and price signal.",
            "Klima, Boden, Sorte und Erntezeitpunkt prägen das Blatt, lange bevor es gemahlen wird. Kühlere Regionen und Erstpflückung ergeben tendenziell süßeren, lebendigeren Matcha; wärmere Regionen und spätere Ernten ergeben kräftigere, herbere Profile, die sich besser zum Mischen eignen. Die Herkunft ist auch ein Rückverfolgbarkeits- und Preissignal.",
            "El clima, el suelo, el cultivar y el momento de la cosecha moldean la hoja antes de molerse. Las regiones más frías y la hoja de primera cosecha tienden a dar un matcha más dulce y vivo; las regiones más cálidas y las cosechas tardías dan perfiles más intensos y astringentes, mejores para mezclar. El origen es también una señal de trazabilidad y precio.",
            "Le climat, le sol, le cultivar et le moment de la récolte façonnent la feuille bien avant le broyage. Les régions plus fraîches et la feuille de première récolte donnent un matcha plus doux et plus vif ; les régions plus chaudes et les récoltes tardives donnent des profils plus corsés et astringents, mieux adaptés à l'assemblage. L'origine est aussi un signal de traçabilité et de prix.",
            "Klimat, gleba, odmiana i termin zbioru kształtują liść, zanim jeszcze zostanie zmielony. Chłodniejsze regiony i liść z pierwszego zbioru dają zwykle słodszą, żywszą matchę; cieplejsze regiony i późniejsze zbiory dają mocniejsze, bardziej cierpkie profile, lepsze do mieszania. Pochodzenie to również sygnał identyfikowalności i ceny.",
            "氣候、土壤、品種與採收時機在研磨之前就形塑了茶葉。較涼爽的地區與首採茶葉往往帶來更甘甜、更鮮綠的抹茶；較溫暖的地區與較晚的採收則帶來更濃、更澀、更適合拼配的風味。產地同時也是可追溯性與價格的信號。",
          ),
        ],
      },
      {
        heading: L("The Japanese gardens", "Die japanischen Gärten", "Los jardines japoneses", "Les jardins japonais", "Japońskie ogrody", "日本茶園"),
        body: [
          L(
            "Uji (Kyoto) is the historic heart of matcha — refined, sweet, prized for ceremonial grades. Kagoshima, in the warm south, harvests early and at scale, with a fresh, vibrant profile. Nishio (Aichi) is a long-established milling region known for consistency. Each commands a premium and suits drinking grades.",
            "Uji (Kyoto) ist das historische Herz des Matcha — fein, süß, geschätzt für Ceremonial-Grade. Kagoshima im warmen Süden erntet früh und in großem Umfang, mit frischem, lebendigem Profil. Nishio (Aichi) ist eine alteingesessene Mahlregion, bekannt für Konstanz. Jede hat einen Aufpreis und eignet sich für Trinkgrade.",
            "Uji (Kioto) es el corazón histórico del matcha — refinado, dulce, apreciado para los grados ceremoniales. Kagoshima, en el cálido sur, cosecha temprano y a escala, con un perfil fresco y vibrante. Nishio (Aichi) es una región de molienda de larga tradición conocida por su consistencia. Cada una tiene una prima y encaja con los grados para beber.",
            "Uji (Kyoto) est le cœur historique du matcha — raffiné, doux, prisé pour les grades ceremonial. Kagoshima, dans le sud chaud, récolte tôt et à grande échelle, avec un profil frais et vibrant. Nishio (Aichi) est une région de broyage de longue date, réputée pour sa régularité. Chacune se paie une prime et convient aux grades à boire.",
            "Uji (Kioto) to historyczne serce matchy — wyrafinowane, słodkie, cenione w gatunkach ceremonial. Kagoshima na ciepłym południu zbiera wcześnie i na dużą skalę, o świeżym, żywym profilu. Nishio (Aichi) to region mielenia o długiej tradycji, znany ze spójności. Każde ma wyższą cenę i pasuje do gatunków do picia.",
            "宇治（京都）是抹茶的歷史核心——細緻、甘甜，於 ceremonial 等級備受推崇。鹿兒島位於溫暖的南部，採收早且量大，風味清新鮮活。西尾（愛知）是歷史悠久的研磨產區，以一致性聞名。三者價格較高，適合飲用等級。",
          ),
        ],
      },
      {
        heading: L("Beyond Japan", "Jenseits von Japan", "Más allá de Japón", "Au-delà du Japon", "Poza Japonią", "日本之外"),
        body: [
          L(
            "China produces large, consistent volumes of green tea suitable for premium and culinary grades, often at a lower price point — useful when colour and cost matter more than a ceremonial cup. The key is the same everywhere: single-origin traceability and a lab report per batch, so value never means unknown.",
            "China produziert große, konstante Mengen Grüntee für Premium- und Culinary-Grade, oft zu einem niedrigeren Preis — nützlich, wenn Farbe und Kosten wichtiger sind als eine Ceremonial-Tasse. Der Schlüssel ist überall gleich: Single-Origin-Rückverfolgbarkeit und ein Laborbericht pro Charge, damit Wert nie unbekannt bedeutet.",
            "China produce grandes volúmenes constantes de té verde aptos para grados premium y culinario, a menudo a un precio más bajo — útil cuando el color y el coste importan más que una taza ceremonial. La clave es la misma en todas partes: trazabilidad de origen único y un informe de laboratorio por lote, para que valor nunca signifique desconocido.",
            "La Chine produit de grands volumes constants de thé vert adaptés aux grades premium et culinary, souvent à un prix inférieur — utile quand la couleur et le coût comptent plus qu'une tasse ceremonial. La clé est la même partout : traçabilité mono-origine et rapport de laboratoire par lot, pour que valeur ne rime jamais avec inconnu.",
            "Chiny produkują duże, stałe ilości zielonej herbaty odpowiedniej dla gatunków premium i culinary, często w niższej cenie — przydatne, gdy kolor i koszt liczą się bardziej niż ceremonialna filiżanka. Klucz jest wszędzie ten sam: identyfikowalność jednego źródła i raport laboratoryjny dla każdej partii, aby wartość nigdy nie oznaczała niewiadomej.",
            "中國能生產大量且穩定的綠茶，適合 premium 與 culinary 等級，價格往往更低——當色澤與成本比 ceremonial 純飲更重要時很實用。各地的關鍵都相同：單一產地可追溯性與逐批的實驗室報告，讓「性價比」永遠不等於「來源不明」。",
          ),
        ],
      },
    ],
    faqs: [
      {
        q: L("Is Japanese matcha always better than Chinese?", "Ist japanischer Matcha immer besser als chinesischer?", "¿El matcha japonés es siempre mejor que el chino?", "Le matcha japonais est-il toujours meilleur que le chinois ?", "Czy japońska matcha jest zawsze lepsza od chińskiej?", "日本抹茶一定比中國抹茶好嗎？"),
        a: L(
          "For ceremonial drinking grades, Japanese gardens set the standard. For premium and culinary uses at volume, well-sourced Chinese matcha can be an excellent, cost-effective fit — provided it is single-origin and lab-tested.",
          "Bei Ceremonial-Trinkgraden setzen japanische Gärten den Standard. Für Premium- und Culinary-Anwendungen im großen Maßstab kann gut beschaffter chinesischer Matcha hervorragend und kosteneffizient passen — sofern er Single-Origin und laborgeprüft ist.",
          "Para los grados ceremoniales de beber, los jardines japoneses marcan el estándar. Para usos premium y culinarios a volumen, un matcha chino bien abastecido puede encajar de forma excelente y rentable — siempre que sea de origen único y analizado en laboratorio.",
          "Pour les grades ceremonial à boire, les jardins japonais fixent la norme. Pour les usages premium et culinary au volume, un matcha chinois bien sourcé peut être un excellent choix économique — à condition qu'il soit mono-origine et testé en laboratoire.",
          "W ceremonialnych gatunkach do picia standard wyznaczają japońskie ogrody. Do zastosowań premium i culinary na dużą skalę dobrze pozyskana chińska matcha może być doskonałym, opłacalnym wyborem — pod warunkiem, że jest z jednego źródła i badana laboratoryjnie.",
          "在 ceremonial 飲用等級，日本茶園樹立標準。在量產的 premium 與 culinary 用途上，來源良好的中國抹茶可以是絕佳且具成本效益的選擇——前提是單一產地且經實驗室檢驗。",
        ),
      },
      {
        q: L("Can you blend origins for consistency?", "Kann man Herkünfte für Konstanz mischen?", "¿Se pueden mezclar orígenes para lograr consistencia?", "Peut-on assembler des origines pour la régularité ?", "Czy można mieszać pochodzenia dla spójności?", "可以拼配不同產地以維持一致性嗎？"),
        a: L(
          "Yes. Multi-origin blending, done transparently and documented per batch, is a common way to hold a consistent spec and secure supply across a year.",
          "Ja. Multi-Origin-Blending, transparent durchgeführt und pro Charge dokumentiert, ist ein üblicher Weg, eine konstante Spezifikation zu halten und die Versorgung über ein Jahr zu sichern.",
          "Sí. La mezcla de múltiples orígenes, hecha con transparencia y documentada por lote, es una forma común de mantener una especificación constante y asegurar el suministro durante todo el año.",
          "Oui. L'assemblage multi-origines, réalisé en toute transparence et documenté par lot, est un moyen courant de tenir une spécification constante et de sécuriser l'approvisionnement sur l'année.",
          "Tak. Mieszanie wielu pochodzeń, wykonywane przejrzyście i dokumentowane dla każdej partii, to powszechny sposób na utrzymanie stałej specyfikacji i zabezpieczenie dostaw przez cały rok.",
          "可以。透明進行並逐批記錄的多產地拼配，是維持一致規格並在全年間確保供應的常見做法。",
        ),
      },
    ],
    relatedProducts: ["matcha"],
  },

  {
    slug: "the-people-behind-superfoods-partners",
    date: "2026-07-30",
    author: "Leonard",
    readingMins: 4,
    hero: "/photos/grower-portrait.jpg",
    heroAlt: L(
      "A grower at origin, one of the people behind every batch",
      "Ein Erzeuger am Ursprung, einer der Menschen hinter jeder Charge",
      "Un cultivador en origen, una de las personas detrás de cada lote",
      "Un cultivateur à l'origine, l'une des personnes derrière chaque lot",
      "Producent u źródła, jedna z osób stojących za każdą partią",
      "產地的一位茶農，每一批背後的人之一",
    ),
    category: L("The team", "Das Team", "El equipo", "L'équipe", "Zespół", "團隊"),
    authorRole: L("Superfoods Partners", "Superfoods Partners", "Superfoods Partners", "Superfoods Partners", "Superfoods Partners", "Superfoods Partners"),
    title: L(
      "The people behind Superfoods Partners",
      "Die Menschen hinter Superfoods Partners",
      "Las personas detrás de Superfoods Partners",
      "Les personnes derrière Superfoods Partners",
      "Ludzie stojący za Superfoods Partners",
      "Superfoods Partners 背後的人",
    ),
    metaTitle: L(
      "The People Behind Superfoods Partners — Meet the Team",
      "Die Menschen hinter Superfoods Partners — das Team",
      "Las Personas Detrás de Superfoods Partners — El Equipo",
      "Les Personnes Derrière Superfoods Partners — L'Équipe",
      "Ludzie za Superfoods Partners — Poznaj Zespół",
      "Superfoods Partners 背後的團隊",
    ),
    metaDescription: L(
      "Meet the team behind Superfoods Partners — the people who vet the gardens, test every batch and pick up the phone. Trust starts with knowing who sources your matcha.",
      "Lernen Sie das Team hinter Superfoods Partners kennen — die Menschen, die die Gärten prüfen, jede Charge testen und ans Telefon gehen. Vertrauen beginnt damit zu wissen, wer Ihren Matcha beschafft.",
      "Conozca al equipo detrás de Superfoods Partners — las personas que evalúan los jardines, analizan cada lote y contestan el teléfono. La confianza empieza por saber quién abastece su matcha.",
      "Rencontrez l'équipe derrière Superfoods Partners — les personnes qui évaluent les jardins, testent chaque lot et décrochent le téléphone. La confiance commence par savoir qui source votre matcha.",
      "Poznaj zespół stojący za Superfoods Partners — ludzi, którzy oceniają ogrody, badają każdą partię i odbierają telefon. Zaufanie zaczyna się od wiedzy, kto pozyskuje twoją matchę.",
      "認識 Superfoods Partners 背後的團隊——評估茶園、檢驗每批、接聽電話的人。信任始於知道是誰為你採購抹茶。",
    ),
    dek: L(
      "Sourcing you can trust starts with people you can name. Meet the small, named team that vets the gardens, tests every batch and answers the phone.",
      "Beschaffung, der Sie vertrauen, beginnt mit Menschen, die Sie beim Namen kennen. Lernen Sie das kleine, namentlich bekannte Team kennen, das die Gärten prüft, jede Charge testet und ans Telefon geht.",
      "El abastecimiento en el que puede confiar empieza con personas a las que puede nombrar. Conozca al pequeño equipo, con nombre propio, que evalúa los jardines, analiza cada lote y contesta el teléfono.",
      "Un approvisionnement digne de confiance commence par des personnes que vous pouvez nommer. Rencontrez la petite équipe identifiée qui évalue les jardins, teste chaque lot et répond au téléphone.",
      "Zaopatrzenie, któremu ufasz, zaczyna się od ludzi, których możesz wskazać z imienia. Poznaj mały, znany z imienia zespół, który ocenia ogrody, bada każdą partię i odbiera telefon.",
      "值得信任的採購，始於你叫得出名字的人。認識這支評估茶園、檢驗每批、接聽電話的具名小團隊。",
    ),
    lede: L(
      "Superfoods Partners is run by a small, named team working across sourcing, quality control and partnerships, from our three locations. Behind every batch is a specific person who vetted the garden, tested the material or took your call — not an anonymous broker.",
      "Superfoods Partners wird von einem kleinen, namentlich bekannten Team geführt, das an unseren drei Standorten in Beschaffung, Qualitätskontrolle und Partnerschaften arbeitet. Hinter jeder Charge steht eine konkrete Person, die den Garten geprüft, das Material getestet oder Ihren Anruf entgegengenommen hat — kein anonymer Zwischenhändler.",
      "Superfoods Partners está dirigida por un equipo pequeño y con nombre propio que trabaja en abastecimiento, control de calidad y alianzas desde nuestras tres sedes. Detrás de cada lote hay una persona concreta que evaluó el jardín, analizó el material o atendió su llamada — no un intermediario anónimo.",
      "Superfoods Partners est gérée par une petite équipe identifiée qui travaille sur le sourcing, le contrôle qualité et les partenariats, depuis nos trois sites. Derrière chaque lot, il y a une personne précise qui a évalué le jardin, testé la matière ou pris votre appel — pas un courtier anonyme.",
      "Superfoods Partners jest prowadzona przez mały, znany z imienia zespół, działający w obszarze sourcingu, kontroli jakości i partnerstw w naszych trzech lokalizacjach. Za każdą partią stoi konkretna osoba, która oceniła ogród, zbadała materiał lub odebrała twój telefon — nie anonimowy pośrednik.",
      "Superfoods Partners 由一支叫得出名字的小團隊營運，橫跨採購、品質管制與合作關係，分布於我們的三個據點。每一批背後都有一位具體的人——評估茶園、檢驗材料或接聽你的電話——而非匿名的中間商。",
    ),
    sections: [
      {
        heading: L("A team, not a middleman", "Ein Team, kein Zwischenhändler", "Un equipo, no un intermediario", "Une équipe, pas un intermédiaire", "Zespół, nie pośrednik", "一支團隊，而非中間商"),
        body: [
          L(
            "A small, named team carries the work across the chain. Wanjin leads supply chain and sourcing; Fannie sources at origin; Candy handles partnerships; Lucinda runs quality control — the sourcing and quality-control core, close to the gardens we work with. Commercial teams in Amsterdam and Los Angeles serve Europe and the Americas.",
            "Ein kleines, namentlich bekanntes Team trägt die Arbeit über die gesamte Kette. Wanjin leitet Lieferkette und Beschaffung; Fannie beschafft am Ursprung; Candy betreut Partnerschaften; Lucinda verantwortet die Qualitätskontrolle — der Kern aus Beschaffung und Qualitätskontrolle, nah an den Gärten, mit denen wir zusammenarbeiten. Kommerzielle Teams in Amsterdam und Los Angeles betreuen Europa und Amerika.",
            "Un equipo pequeño y con nombre propio lleva el trabajo a lo largo de la cadena. Wanjin lidera la cadena de suministro y el abastecimiento; Fannie abastece en origen; Candy gestiona las alianzas; Lucinda dirige el control de calidad — el núcleo de abastecimiento y control de calidad, cerca de los jardines con los que trabajamos. Equipos comerciales en Ámsterdam y Los Angeles atienden Europa y América.",
            "Une petite équipe identifiée porte le travail sur toute la chaîne. Wanjin dirige la chaîne d'approvisionnement et le sourcing ; Fannie source à l'origine ; Candy gère les partenariats ; Lucinda pilote le contrôle qualité — le cœur sourcing et contrôle qualité, au plus près des jardins avec lesquels nous travaillons. Des équipes commerciales à Amsterdam et Los Angeles servent l'Europe et les Amériques.",
            "Mały, znany z imienia zespół prowadzi pracę wzdłuż całego łańcucha. Wanjin kieruje łańcuchem dostaw i sourcingiem; Fannie pozyskuje u źródła; Candy zajmuje się partnerstwami; Lucinda prowadzi kontrolę jakości — trzon sourcingu i kontroli jakości, blisko ogrodów, z którymi współpracujemy. Zespoły handlowe w Amsterdamie i Los Angeles obsługują Europę i obie Ameryki.",
            "一支叫得出名字的小團隊扛起整條供應鏈的工作。Wanjin 主導供應鏈與採購；Fannie 於產地採購；Candy 負責合作關係；Lucinda 掌管品質管制——這是貼近與我們合作茶園的採購與品質管制核心。阿姆斯特丹與洛杉磯的商務團隊則服務歐洲與美洲。",
          ),
        ],
      },
      {
        heading: L("What that means for your order", "Was das für Ihre Bestellung bedeutet", "Qué significa para su pedido", "Ce que cela signifie pour votre commande", "Co to oznacza dla twojego zamówienia", "這對你的訂單意味著什麼"),
        body: [
          L(
            "It means one person has stood in the garden and knows the grower by name; another has tested the batch against pesticide, heavy-metal, microbiology and radiation panels before it shipped; and there is always someone you can reach within your own working day. Nothing important rides on a chain of strangers.",
            "Es bedeutet, dass eine Person im Garten stand und den Erzeuger beim Namen kennt; eine andere die Charge vor dem Versand auf Pestizide, Schwermetalle, Mikrobiologie und Radioaktivität geprüft hat; und dass immer jemand innerhalb Ihres Arbeitstags erreichbar ist. Nichts Wichtiges hängt an einer Kette von Fremden.",
            "Significa que una persona ha estado en el jardín y conoce al cultivador por su nombre; que otra ha analizado el lote frente a paneles de pesticidas, metales pesados, microbiología y radiación antes de enviarlo; y que siempre hay alguien a quien puede contactar dentro de su jornada laboral. Nada importante depende de una cadena de desconocidos.",
            "Cela signifie qu'une personne s'est tenue dans le jardin et connaît le cultivateur par son nom ; qu'une autre a testé le lot pour les pesticides, métaux lourds, microbiologie et radioactivité avant l'expédition ; et qu'il y a toujours quelqu'un que vous pouvez joindre pendant votre journée de travail. Rien d'important ne repose sur une chaîne d'inconnus.",
            "Oznacza to, że jedna osoba stała w ogrodzie i zna producenta z imienia; inna zbadała partię pod kątem pestycydów, metali ciężkich, mikrobiologii i promieniowania przed wysyłką; i zawsze jest ktoś, z kim skontaktujesz się w swoim dniu pracy. Nic ważnego nie zależy od łańcucha obcych ludzi.",
            "這意味著有一個人親自站在茶園、叫得出茶農的名字；另一個人在出貨前針對農藥、重金屬、微生物與輻射檢驗該批；而且永遠有一位能在你的工作時間內聯繫到的人。任何重要的事都不會託付給一串陌生人。",
          ),
        ],
      },
      {
        heading: L("Why we put names to it", "Warum wir Namen dazu nennen", "Por qué le ponemos nombres", "Pourquoi nous y mettons des noms", "Dlaczego podajemy imiona", "為何我們具名"),
        body: [
          L(
            "'Trusted at origin' only means something if there is a real person standing at that origin. Naming the team is how we stay accountable: if a batch is off-spec, you know exactly who owns it. That is the difference between a supplier and a supply chain you can build on.",
            "„Am Ursprung vertraut“ bedeutet nur etwas, wenn dort eine echte Person steht. Das Team zu benennen ist unsere Art, verantwortlich zu bleiben: Ist eine Charge außerhalb der Spezifikation, wissen Sie genau, wer dafür einsteht. Das ist der Unterschied zwischen einem Lieferanten und einer Lieferkette, auf die Sie bauen können.",
            "«Confianza en origen» solo significa algo si hay una persona real en ese origen. Nombrar al equipo es nuestra forma de rendir cuentas: si un lote está fuera de especificación, sabe exactamente quién responde por él. Esa es la diferencia entre un proveedor y una cadena de suministro sobre la que construir.",
            "« La confiance en origine » n'a de sens que s'il y a une personne réelle à cette origine. Nommer l'équipe, c'est notre façon de rester responsables : si un lot est hors spécification, vous savez exactement qui en répond. C'est la différence entre un fournisseur et une chaîne d'approvisionnement sur laquelle bâtir.",
            "„Zaufanie u źródła” coś znaczy tylko wtedy, gdy w tym źródle stoi prawdziwa osoba. Podawanie imion zespołu to nasz sposób na odpowiedzialność: jeśli partia jest niezgodna ze specyfikacją, wiesz dokładnie, kto za nią odpowiada. To różnica między dostawcą a łańcuchem dostaw, na którym można budować.",
            "「源頭可信賴」唯有在源頭確實站著一位真實的人時才有意義。為團隊具名是我們負責的方式：若某批不符規格，你清楚知道由誰負責。這正是「供應商」與「可依靠的供應鏈」之間的差別。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: L("Wanjin", "Wanjin", "Wanjin", "Wanjin", "Wanjin", "Wanjin"), value: L("Supply chain & sourcing", "Lieferkette & Beschaffung", "Cadena de suministro y abastecimiento", "Chaîne d'approvisionnement & sourcing", "Łańcuch dostaw i sourcing", "供應鏈與採購") },
      { label: L("Fannie", "Fannie", "Fannie", "Fannie", "Fannie", "Fannie"), value: L("Sourcing", "Beschaffung", "Abastecimiento", "Sourcing", "Sourcing", "採購") },
      { label: L("Candy", "Candy", "Candy", "Candy", "Candy", "Candy"), value: L("Partnerships", "Partnerschaften", "Alianzas", "Partenariats", "Partnerstwa", "合作關係") },
      { label: L("Lucinda", "Lucinda", "Lucinda", "Lucinda", "Lucinda", "Lucinda"), value: L("Quality control", "Qualitätskontrolle", "Control de calidad", "Contrôle qualité", "Kontrola jakości", "品質管制") },
      { label: L("Based", "Sitz", "Sede", "Basée à", "Siedziba", "據點"), value: L("Three locations", "Drei Standorte", "Tres sedes", "Trois sites", "Trzy lokalizacje", "三個據點") },
    ],
    faqs: [
      {
        q: L("Can I speak to the sourcing team directly?", "Kann ich direkt mit dem Beschaffungsteam sprechen?", "¿Puedo hablar directamente con el equipo de abastecimiento?", "Puis-je parler directement à l'équipe de sourcing ?", "Czy mogę rozmawiać bezpośrednio z zespołem sourcingu?", "我可以直接與採購團隊聯繫嗎？"),
        a: L(
          "Yes. You work with named people across our locations, not a faceless order desk — reachable within your own working day.",
          "Ja. Sie arbeiten mit namentlich bekannten Menschen an unseren Standorten, nicht mit einem gesichtslosen Bestell-Desk — erreichbar innerhalb Ihres Arbeitstags.",
          "Sí. Trabaja con personas con nombre en nuestras sedes, no con un mostrador de pedidos anónimo — accesibles dentro de su jornada laboral.",
          "Oui. Vous travaillez avec des personnes identifiées sur nos différents sites, pas un guichet de commandes anonyme — joignables pendant votre journée de travail.",
          "Tak. Współpracujesz z konkretnymi osobami w naszych lokalizacjach, a nie z anonimowym działem zamówień — dostępnymi w twoim dniu pracy.",
          "可以。你面對的是我們各據點具名的人，而非無名的接單櫃台——在你的工作時間內可聯繫。",
        ),
      },
      {
        q: L("Where is the team based?", "Wo sitzt das Team?", "¿Dónde está el equipo?", "Où est basée l'équipe ?", "Gdzie znajduje się zespół?", "團隊在哪裡？"),
        a: L(
          "Across our three locations — Hong Kong, Amsterdam and Los Angeles — close to the origins we source from and the manufacturers we supply.",
          "An unseren drei Standorten — Hongkong, Amsterdam und Los Angeles — nah an den Ursprüngen, bei denen wir beschaffen, und den Herstellern, die wir beliefern.",
          "En nuestras tres sedes — Hong Kong, Ámsterdam y Los Angeles — cerca de los orígenes de los que nos abastecemos y de los fabricantes a los que suministramos.",
          "Sur nos trois sites — Hong Kong, Amsterdam et Los Angeles — au plus près des origines où nous nous approvisionnons et des fabricants que nous fournissons.",
          "W naszych trzech lokalizacjach — Hongkong, Amsterdam i Los Angeles — blisko źródeł, z których pozyskujemy, i producentów, których zaopatrujemy.",
          "分布於我們的三個據點——香港、阿姆斯特丹與洛杉磯——貼近我們採購的產地，以及我們供貨的製造商。",
        ),
      },
    ],
    relatedProducts: ["matcha"],
  },

  {
    slug: "what-is-ube-powder",
    date: "2026-07-30",
    updated: "2026-11-04",
    author: "Fannie",
    readingMins: 4,
    hero: "/products/ube.jpg",
    heroAlt: L(
      "Ube purple yam powder, milled to a clean violet",
      "Ube-Pulver aus lila Yamswurzel, zu klarem Violett gemahlen",
      "Ube en polvo de ñame morado, molido a un violeta limpio",
      "Poudre d'igname pourpre ube, moulue en un violet net",
      "Sproszkowany fioletowy pochrzyn ube, zmielony na czysty fiolet",
      "紫山藥 ube 粉，研磨成純淨的紫色",
    ),
    category: L("Ingredient guide", "Zutaten-Ratgeber", "Guía de ingredientes", "Guide des ingrédients", "Przewodnik po składnikach", "原料指南"),
    authorRole: L("Sourcing", "Beschaffung", "Abastecimiento", "Sourcing", "Sourcing", "採購"),
    title: L(
      "What is ube powder? Colour, flavour and how to use it",
      "Was ist Ube-Pulver? Farbe, Geschmack und Verwendung",
      "¿Qué es el ube en polvo? Color, sabor y cómo usarlo",
      "Qu'est-ce que la poudre d'ube ? Couleur, goût et usages",
      "Czym jest ube w proszku? Kolor, smak i zastosowanie",
      "什麼是 ube 粉？色澤、風味與用法",
    ),
    metaTitle: L(
      "What Is Ube? Ube Powder Explained: Colour, Uses & Sourcing",
      "Was ist Ube-Pulver? Ube vs. Taro & Süßkartoffel",
      "¿Qué Es el Ube? Ube en Polvo vs Taro y Camote Morado",
      "Qu'est-ce que l'Ube ? Poudre d'Ube vs Taro & Patate Douce",
      "Czym Jest Ube? Ube w Proszku a Taro i Batat",
      "Ube 是什麼？紫山藥，不是紫薯也不是芋頭｜Ube 粉指南",
    ),
    metaDescription: L(
      "What is ube? A purple yam (Dioscorea alata) with a natural violet colour. What ube powder is and how manufacturers use it in drinks, bakery and ice cream.",
      "Ube ist lila Yamswurzel (Dioscorea alata), weder Taro noch lila Süßkartoffel. Was Ube-Pulver ist, seine Farbe, sein Geschmack und die Verwendung.",
      "El ube es ñame morado (Dioscorea alata) — no es taro ni camote morado. Qué es el ube en polvo, su violeta natural, su sabor tipo vainilla y cómo lo usan los fabricantes.",
      "L'ube est une igname pourpre (Dioscorea alata) — ni taro, ni patate douce violette. Ce qu'est la poudre d'ube, son violet naturel, son goût vanillé et comment les fabricants l'utilisent.",
      "Ube to fioletowy pochrzyn (Dioscorea alata) — ani taro, ani fioletowy batat. Czym jest ube w proszku, jego naturalny fiolet, waniliowy smak i jak używają go producenci.",
      "Ube 是什麼（ube是什么）？Ube 的中文是紫山藥（Dioscorea alata），不是紫薯，也不是芋頭。一次看懂 ube 粉的天然紫色、香草般風味，以及飲品、烘焙與冰淇淋的用法與採購重點。",
    ),
    dek: L(
      "The vivid purple yam powder behind lattes, bakery and ice cream — what it is, how it tastes, and what to know before you buy at volume.",
      "Das leuchtend lila Yams-Pulver hinter Lattes, Backwaren und Eis — was es ist, wie es schmeckt und was Sie vor dem Großeinkauf wissen sollten.",
      "El vibrante polvo de ñame morado detrás de lattes, bollería y helados — qué es, a qué sabe y qué saber antes de comprar a volumen.",
      "La poudre d'igname pourpre éclatante derrière lattes, boulangerie et glaces — ce que c'est, son goût, et ce qu'il faut savoir avant d'acheter en volume.",
      "Żywy fioletowy proszek z pochrzynu w latte, wypiekach i lodach — czym jest, jak smakuje i co wiedzieć przed zakupem hurtowym.",
      "拿鐵、烘焙與冰淇淋背後那抹鮮豔的紫山藥粉——它是什麼、嚐起來如何，以及大量採購前該知道什麼。",
    ),
    lede: L(
      "Ube powder is dried, milled purple yam (Dioscorea alata) — prized for a naturally vivid violet colour and a soft, vanilla-like sweetness, with no artificial dye. It has moved from Filipino kitchens to menus worldwide, and manufacturers reach for it wherever a clean natural purple is worth more than a synthetic one.",
      "Ube-Pulver ist getrocknete, gemahlene lila Yamswurzel (Dioscorea alata) — geschätzt für ein natürlich leuchtendes Violett und eine weiche, vanilleartige Süße, ohne künstlichen Farbstoff. Von philippinischen Küchen ist es auf Speisekarten weltweit gewandert, und Hersteller greifen dorthin, wo ein sauberes natürliches Violett mehr wert ist als ein synthetisches.",
      "El ube en polvo es ñame morado seco y molido (Dioscorea alata) — apreciado por un color violeta naturalmente vivo y un dulzor suave tipo vainilla, sin colorante artificial. Ha pasado de las cocinas filipinas a las cartas de todo el mundo, y los fabricantes lo eligen donde un morado natural y limpio vale más que uno sintético.",
      "La poudre d'ube est de l'igname pourpre séchée et moulue (Dioscorea alata) — prisée pour une couleur violette naturellement vive et une douceur vanillée, sans colorant artificiel. Passée des cuisines philippines aux cartes du monde entier, les fabricants la choisissent là où un violet naturel et net vaut mieux qu'un synthétique.",
      "Ube w proszku to suszony, zmielony fioletowy pochrzyn (Dioscorea alata) — ceniony za naturalnie żywy fiolet i łagodną, waniliową słodycz, bez sztucznego barwnika. Przeszedł z filipińskich kuchni do menu na całym świecie, a producenci sięgają po niego tam, gdzie czysty naturalny fiolet jest wart więcej niż syntetyczny.",
      "Ube 是什麼？Ube 是菲律賓的紫山藥（又稱大薯，Dioscorea alata），不是紫薯，也不是芋頭。Ube 粉則是乾燥研磨的紫山藥——以天然鮮豔的紫色與柔和的香草般甜味著稱，不含人工色素。它已從菲律賓廚房走上世界各地的菜單；當「乾淨的天然紫」比合成色素更有價值時，製造商便會選它。",
    ),
    sections: [
      {
        heading: L("Where ube comes from", "Woher Ube kommt", "De dónde viene el ube", "D'où vient l'ube", "Skąd pochodzi ube", "Ube 的來源"),
        body: [
          L(
            "Ube is a purple yam long grown in the Philippines, where it is a staple of desserts like halaya and ice cream. The colour comes from natural anthocyanins in the tuber, not from dye. Good powder is milled from mature yam, dried and screened for a consistent particle size and colour.",
            "Ube ist eine lila Yamswurzel, die seit Langem auf den Philippinen angebaut wird, wo sie zu Desserts wie Halaya und Eis gehört. Die Farbe stammt aus natürlichen Anthocyanen der Knolle, nicht aus Farbstoff. Gutes Pulver wird aus reifer Yamswurzel gemahlen, getrocknet und auf gleichmäßige Partikelgröße und Farbe geprüft.",
            "El ube es un ñame morado cultivado desde hace mucho en Filipinas, donde es básico en postres como el halaya y el helado. El color proviene de antocianinas naturales del tubérculo, no de colorante. Un buen polvo se muele de ñame maduro, se seca y se controla para lograr un tamaño de partícula y un color constantes.",
            "L'ube est une igname pourpre cultivée de longue date aux Philippines, où elle est un incontournable de desserts comme le halaya et la glace. La couleur vient des anthocyanes naturelles du tubercule, pas d'un colorant. Une bonne poudre est moulue à partir d'igname mûre, séchée et contrôlée pour une granulométrie et une couleur constantes.",
            "Ube to fioletowy pochrzyn od dawna uprawiany na Filipinach, gdzie jest podstawą deserów takich jak halaya i lody. Kolor pochodzi z naturalnych antocyjanów bulwy, nie z barwnika. Dobry proszek mieli się z dojrzałej bulwy, suszy i kontroluje pod kątem stałej wielkości cząstek i koloru.",
            "Ube 是長期在菲律賓栽培的紫山藥，是 halaya、冰淇淋等甜點的主角。其色澤來自塊莖中的天然花青素，而非色素。優質的粉由成熟塊莖研磨、乾燥，並篩選以確保一致的粒徑與色澤。",
          ),
        ],
      },
      {
        heading: L("How it tastes and looks", "Wie es schmeckt und aussieht", "A qué sabe y cómo se ve", "Son goût et son aspect", "Jak smakuje i wygląda", "風味與外觀"),
        body: [
          L(
            "Expect a soft, sweet, vanilla- and coconut-like flavour and a violet-to-lavender colour that survives baking and freezing better than many natural colours. Shade and intensity vary by yam and process, so a consistent spec matters for repeat production.",
            "Erwarten Sie einen weichen, süßen Geschmack nach Vanille und Kokos und eine violett-lavendelfarbene Tönung, die Backen und Gefrieren besser übersteht als viele natürliche Farben. Ton und Intensität variieren je nach Yams und Verfahren — eine konstante Spezifikation ist für wiederkehrende Produktion wichtig.",
            "Espere un sabor suave y dulce, con notas de vainilla y coco, y un color violeta a lavanda que resiste el horneado y la congelación mejor que muchos colores naturales. El tono y la intensidad varían según el ñame y el proceso, así que una especificación constante importa para la producción repetida.",
            "Attendez-vous à un goût doux et sucré, aux notes de vanille et de coco, et à une couleur violet-lavande qui résiste mieux à la cuisson et à la congélation que beaucoup de couleurs naturelles. La teinte et l'intensité varient selon l'igname et le procédé — une spécification constante compte pour la production répétée.",
            "Spodziewaj się łagodnego, słodkiego smaku o nutach wanilii i kokosa oraz koloru fioletowo-lawendowego, który znosi pieczenie i mrożenie lepiej niż wiele naturalnych barw. Odcień i intensywność zależą od pochrzynu i procesu, więc stała specyfikacja jest ważna przy powtarzalnej produkcji.",
            "可期待柔和、香甜、帶香草與椰子氣息的風味，以及紫至薰衣草色的色澤，其耐烘烤與冷凍的表現優於許多天然色素。色調與濃度會因塊莖與製程而異，因此一致的規格對重複生產至關重要。",
          ),
        ],
      },
      {
        heading: L("Ube vs taro — they're not the same", "Ube vs. Taro — nicht dasselbe", "Ube vs taro — no son lo mismo", "Ube vs taro — ce n'est pas la même chose", "Ube kontra taro — to nie to samo", "Ube 與芋頭並不相同"),
        body: [
          L(
            "Ube and taro are often confused. Ube (Dioscorea alata) is a yam with naturally purple flesh and a sweet flavour; taro (Colocasia esculenta) is a corm, milder and at most a greyish lilac. If you want the vivid natural purple and the sweetness, you want ube — check the botanical name on the spec, not just the label.",
            "Ube und Taro werden oft verwechselt. Ube (Dioscorea alata) ist eine Yamswurzel mit von Natur aus violettem Fruchtfleisch und süßem Geschmack; Taro (Colocasia esculenta) ist eine Knolle, milder und höchstens gräulich-lila. Wenn Sie das leuchtende natürliche Violett und die Süße wollen, wollen Sie Ube — prüfen Sie den botanischen Namen in der Spezifikation, nicht nur das Etikett.",
            "El ube y el taro se confunden a menudo. El ube (Dioscorea alata) es un ñame de pulpa naturalmente morada y sabor dulce; el taro (Colocasia esculenta) es un cormo, más suave y como mucho de un lila grisáceo. Si quiere el morado natural vivo y el dulzor, quiere ube — verifique el nombre botánico en la especificación, no solo la etiqueta.",
            "L'ube et le taro sont souvent confondus. L'ube (Dioscorea alata) est une igname à la chair naturellement pourpre et au goût sucré ; le taro (Colocasia esculenta) est un corme, plus doux et au mieux d'un lilas grisâtre. Si vous voulez le violet naturel éclatant et la douceur, c'est l'ube — vérifiez le nom botanique sur la spécification, pas seulement l'étiquette.",
            "Ube i taro są często mylone. Ube (Dioscorea alata) to pochrzyn o naturalnie fioletowym miąższu i słodkim smaku; taro (Colocasia esculenta) to bulwocebula, łagodniejsza i co najwyżej szarolila. Jeśli chcesz żywego naturalnego fioletu i słodyczy, potrzebujesz ube — sprawdź nazwę botaniczną w specyfikacji, nie tylko etykietę.",
            "Ube 與芋頭常被混淆。Ube（Dioscorea alata）是果肉天然呈紫色、味道偏甜的薯類；芋頭（Colocasia esculenta）則是球莖，味道較淡，至多呈灰紫色。若你要的是鮮豔的天然紫與甜味，那就是 ube——請查看規格上的學名，而非只看標籤。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: L("Botanical", "Botanisch", "Botánico", "Botanique", "Nazwa botaniczna", "學名"), value: L("Purple yam (Dioscorea alata)", "Lila Yams (Dioscorea alata)", "Ñame morado (Dioscorea alata)", "Igname pourpre (Dioscorea alata)", "Fioletowy pochrzyn (Dioscorea alata)", "紫山藥（Dioscorea alata）") },
      { label: L("Colour", "Farbe", "Color", "Couleur", "Kolor", "色澤"), value: L("Natural violet — anthocyanins, no dye", "Natürliches Violett — Anthocyane, kein Farbstoff", "Violeta natural — antocianinas, sin colorante", "Violet naturel — anthocyanes, sans colorant", "Naturalny fiolet — antocyjany, bez barwnika", "天然紫——花青素，無色素") },
      { label: L("Flavour", "Geschmack", "Sabor", "Goût", "Smak", "風味"), value: L("Soft, sweet, vanilla-like", "Weich, süß, vanilleartig", "Suave, dulce, tipo vainilla", "Doux, sucré, vanillé", "Łagodny, słodki, waniliowy", "柔和、香甜、香草般") },
      { label: L("Caffeine", "Koffein", "Cafeína", "Caféine", "Kofeina", "咖啡因"), value: L("Caffeine-free", "Koffeinfrei", "Sin cafeína", "Sans caféine", "Bez kofeiny", "無咖啡因") },
      { label: L("Origin", "Ursprung", "Origen", "Origine", "Pochodzenie", "產地"), value: L("Philippines (+ China lane for scale)", "Philippinen (+ China-Lane für Skalierung)", "Filipinas (+ ruta de China para escala)", "Philippines (+ voie Chine pour l'échelle)", "Filipiny (+ tor Chin dla skali)", "菲律賓（＋中國供應線以擴量）") },
    ],
    faqs: [
      {
        q: L("Is ube powder the same as purple yam powder?", "Ist Ube-Pulver dasselbe wie lila Yams-Pulver?", "¿El ube en polvo es lo mismo que el ñame morado en polvo?", "La poudre d'ube est-elle la même que la poudre d'igname pourpre ?", "Czy ube w proszku to to samo co fioletowy pochrzyn w proszku?", "Ube 粉和紫山藥粉是一樣的嗎？"),
        a: L(
          "Yes — ube is the Filipino name for purple yam (Dioscorea alata), so 'ube powder' and 'purple yam powder' are the same milled ingredient.",
          "Ja — Ube ist der philippinische Name für lila Yams (Dioscorea alata), also sind „Ube-Pulver“ und „lila Yams-Pulver“ dieselbe gemahlene Zutat.",
          "Sí — ube es el nombre filipino del ñame morado (Dioscorea alata), así que «ube en polvo» y «ñame morado en polvo» son el mismo ingrediente molido.",
          "Oui — ube est le nom philippin de l'igname pourpre (Dioscorea alata), donc « poudre d'ube » et « poudre d'igname pourpre » désignent le même ingrédient moulu.",
          "Tak — ube to filipińska nazwa fioletowego pochrzynu (Dioscorea alata), więc „ube w proszku” i „fioletowy pochrzyn w proszku” to ten sam zmielony składnik.",
          "是的——ube 是紫山藥（Dioscorea alata）的菲律賓語名稱，因此「ube 粉」與「紫山藥粉」是同一種研磨原料。",
        ),
      },
      {
        q: L("Does ube powder contain artificial colour?", "Enthält Ube-Pulver künstliche Farbe?", "¿El ube en polvo contiene color artificial?", "La poudre d'ube contient-elle un colorant artificiel ?", "Czy ube w proszku zawiera sztuczny barwnik?", "Ube 粉含人工色素嗎？"),
        a: L(
          "Good ube powder is 100% purple yam — the violet is natural anthocyanin, with no added dye. Always confirm it on the Certificate of Analysis.",
          "Gutes Ube-Pulver ist zu 100 % lila Yams — das Violett ist natürliches Anthocyan, ohne zugesetzten Farbstoff. Bestätigen Sie das stets im Analysenzertifikat.",
          "Un buen ube en polvo es 100% ñame morado — el violeta es antocianina natural, sin colorante añadido. Confírmelo siempre en el Certificado de Análisis.",
          "Une bonne poudre d'ube est 100 % igname pourpre — le violet est de l'anthocyane naturelle, sans colorant ajouté. Confirmez-le toujours sur le certificat d'analyse.",
          "Dobry ube w proszku to w 100% fioletowy pochrzyn — fiolet to naturalny antocyjan, bez dodanego barwnika. Zawsze potwierdź to w Certyfikacie Analizy.",
          "優質 ube 粉為 100% 紫山藥——紫色來自天然花青素，不添加色素。請務必於分析證明（COA）上確認。",
        ),
      },
      {
        q: L("Is ube the same as taro?", "Ist Ube dasselbe wie Taro?", "¿El ube es lo mismo que el taro?", "L'ube est-il la même chose que le taro ?", "Czy ube to to samo co taro?", "Ube 和芋頭一樣嗎？"),
        a: L(
          "No. Ube is a sweet purple yam (Dioscorea alata); taro is a milder corm (Colocasia esculenta). Only ube gives the vivid natural purple and sweetness.",
          "Nein. Ube ist eine süße lila Yams (Dioscorea alata); Taro ist eine mildere Knolle (Colocasia esculenta). Nur Ube liefert das leuchtende natürliche Violett und die Süße.",
          "No. El ube es un ñame morado dulce (Dioscorea alata); el taro es un cormo más suave (Colocasia esculenta). Solo el ube da el morado natural vivo y el dulzor.",
          "Non. L'ube est une igname pourpre sucrée (Dioscorea alata) ; le taro est un corme plus doux (Colocasia esculenta). Seul l'ube donne le violet naturel éclatant et la douceur.",
          "Nie. Ube to słodki fioletowy pochrzyn (Dioscorea alata); taro to łagodniejsza bulwocebula (Colocasia esculenta). Tylko ube daje żywy naturalny fiolet i słodycz.",
          "不一樣。Ube 是味甜的紫山藥（Dioscorea alata）；芋頭是味道較淡的球莖（Colocasia esculenta）。只有 ube 能帶來鮮豔的天然紫與甜味。",
        ),
      },
      {
        q: L("Is ube the same as purple sweet potato?", "Ist Ube dasselbe wie lila Süßkartoffel?", "¿El ube es lo mismo que el camote morado?", "L'ube est-il la même chose que la patate douce violette ?", "Czy ube to to samo co fioletowy batat?", "Ube 是紫薯嗎？"),
        a: L(
          "No. Ube is purple yam (Dioscorea alata); purple sweet potato (Ipomoea batatas, such as the Okinawan variety) is a different plant from a different family. Both are purple, so they are often mixed up — check the botanical name on the specification and COA.",
          "Nein. Ube ist lila Yamswurzel (Dioscorea alata); die lila Süßkartoffel (Ipomoea batatas, etwa die Okinawa-Sorte) ist eine andere Pflanze aus einer anderen Familie. Beide sind violett und werden daher oft verwechselt — prüfen Sie den botanischen Namen in Spezifikation und COA.",
          "No. El ube es ñame morado (Dioscorea alata); el camote morado (Ipomoea batatas, como la variedad de Okinawa) es otra planta de otra familia. Ambos son morados y por eso se confunden — verifique el nombre botánico en la especificación y el COA.",
          "Non. L'ube est une igname pourpre (Dioscorea alata) ; la patate douce violette (Ipomoea batatas, comme la variété d'Okinawa) est une autre plante, d'une autre famille. Les deux sont violettes, d'où la confusion — vérifiez le nom botanique sur la spécification et le COA.",
          "Nie. Ube to fioletowy pochrzyn (Dioscorea alata); fioletowy batat (Ipomoea batatas, np. odmiana z Okinawy) to inna roślina z innej rodziny. Oba są fioletowe, więc często się je myli — sprawdź nazwę botaniczną w specyfikacji i COA.",
          "不是。Ube 是紫山藥（Dioscorea alata）；紫薯是紫色的番薯（Ipomoea batatas，例如沖繩紫薯），屬於不同科的植物。兩者都呈紫色，因此常被混淆——請查看規格與 COA 上的學名。",
        ),
      },
    ],
    relatedProducts: ["ube"],
  },

  {
    slug: "ube-powder-bakery-rtd-ice-cream",
    date: "2026-07-30",
    author: "Wanjin",
    readingMins: 5,
    hero: "/products/ube.jpg",
    heroAlt: L(
      "Ube powder for bakery, beverages and frozen desserts",
      "Ube-Pulver für Backwaren, Getränke und Tiefkühldesserts",
      "Ube en polvo para bollería, bebidas y postres congelados",
      "Poudre d'ube pour boulangerie, boissons et desserts glacés",
      "Ube w proszku do wypieków, napojów i mrożonych deserów",
      "用於烘焙、飲品與冷凍甜點的 ube 粉",
    ),
    category: L("Formulation", "Formulierung", "Formulación", "Formulation", "Formulacja", "配方"),
    authorRole: L("Supply chain & sourcing", "Lieferkette & Beschaffung", "Cadena de suministro y abastecimiento", "Chaîne d'approvisionnement & sourcing", "Łańcuch dostaw i sourcing", "供應鏈與採購"),
    title: L(
      "Formulating with ube powder: bakery, RTD and ice cream",
      "Formulieren mit Ube-Pulver: Backwaren, RTD und Eis",
      "Formular con ube en polvo: bollería, RTD y helado",
      "Formuler avec la poudre d'ube : boulangerie, RTD et glace",
      "Formulacja z ube w proszku: wypieki, RTD i lody",
      "以 ube 粉配方：烘焙、即飲與冰淇淋",
    ),
    metaTitle: L(
      "Ube Powder for Bakery, RTD & Ice Cream — Formulator's Guide",
      "Ube-Pulver für Backwaren, RTD & Eis — Formulierungsratgeber",
      "Ube en Polvo para Bollería, RTD y Helado — Guía de Formulación",
      "Poudre d'Ube pour Boulangerie, RTD & Glace — Guide de Formulation",
      "Ube w Proszku do Wypieków, RTD i Lodów — Przewodnik",
      "Ube 粉用於烘焙、即飲與冰淇淋——配方指南",
    ),
    metaDescription: L(
      "How to formulate with ube powder across bakery, beverages and frozen desserts — dosage, colour hold, flavour pairing and sourcing a consistent spec at volume.",
      "Wie man mit Ube-Pulver in Backwaren, Getränken und Tiefkühldesserts formuliert — Dosierung, Farbstabilität, Aromapaarung und Beschaffung einer konstanten Spezifikation im großen Maßstab.",
      "Cómo formular con ube en polvo en bollería, bebidas y postres congelados — dosis, retención del color, maridaje de sabor y abastecimiento de una especificación constante a volumen.",
      "Comment formuler avec la poudre d'ube en boulangerie, boissons et desserts glacés — dosage, tenue de la couleur, accords de saveurs et approvisionnement d'une spécification constante au volume.",
      "Jak formułować z ube w proszku w wypiekach, napojach i mrożonych deserach — dozowanie, utrzymanie koloru, łączenie smaków i pozyskiwanie stałej specyfikacji przy dużych ilościach.",
      "如何在烘焙、飲品與冷凍甜點中以 ube 粉配方——用量、色澤維持、風味搭配，以及大量採購時取得一致規格。",
    ),
    dek: L(
      "A practical guide to putting ube powder to work — where the natural purple performs, how much to use, and what to lock down before scaling.",
      "Ein praktischer Leitfaden, um Ube-Pulver einzusetzen — wo das natürliche Violett wirkt, wie viel man verwendet und was man vor dem Skalieren festlegt.",
      "Una guía práctica para poner a trabajar el ube en polvo — dónde rinde el morado natural, cuánto usar y qué fijar antes de escalar.",
      "Un guide pratique pour mettre la poudre d'ube au travail — où le violet naturel performe, combien en utiliser, et quoi verrouiller avant de passer à l'échelle.",
      "Praktyczny przewodnik, jak wykorzystać ube w proszku — gdzie naturalny fiolet się sprawdza, ile użyć i co ustalić przed skalowaniem.",
      "將 ube 粉付諸實用的實務指南——天然紫在何處表現最佳、用量多少，以及擴產前該鎖定什麼。",
    ),
    lede: L(
      "Ube powder earns its place wherever a natural violet colour and a soft, sweet flavour add value — lattes and RTD drinks, bakery and viennoiserie, ice cream and confectionery. The keys to a good result are dosage, colour stability and a supplier who holds the same spec batch to batch.",
      "Ube-Pulver verdient seinen Platz überall dort, wo ein natürliches Violett und ein weicher, süßer Geschmack Mehrwert bringen — Lattes und RTD-Getränke, Backwaren und Viennoiserie, Eis und Konfekt. Entscheidend für ein gutes Ergebnis sind Dosierung, Farbstabilität und ein Lieferant, der die gleiche Spezifikation von Charge zu Charge hält.",
      "El ube en polvo se gana su lugar donde un color violeta natural y un sabor suave y dulce aportan valor — lattes y bebidas RTD, bollería y viennoiserie, helado y confitería. Las claves de un buen resultado son la dosis, la estabilidad del color y un proveedor que mantenga la misma especificación de lote en lote.",
      "La poudre d'ube gagne sa place partout où une couleur violette naturelle et un goût doux et sucré ajoutent de la valeur — lattes et boissons RTD, boulangerie et viennoiserie, glace et confiserie. Les clés d'un bon résultat sont le dosage, la stabilité de la couleur et un fournisseur qui tient la même spécification d'un lot à l'autre.",
      "Ube w proszku zasługuje na miejsce wszędzie tam, gdzie naturalny fiolet i łagodny, słodki smak dodają wartości — latte i napoje RTD, wypieki i viennoiserie, lody i wyroby cukiernicze. Kluczem do dobrego efektu są dozowanie, stabilność koloru i dostawca utrzymujący tę samą specyfikację od partii do partii.",
      "當天然紫色與柔和甜味能增添價值時，ube 粉便有其用武之地——拿鐵與即飲飲品、烘焙與維也納麵包、冰淇淋與糖果。成功的關鍵在於用量、色澤穩定性，以及能逐批維持相同規格的供應商。",
    ),
    sections: [
      {
        heading: L("Beverages and RTD", "Getränke und RTD", "Bebidas y RTD", "Boissons et RTD", "Napoje i RTD", "飲品與即飲"),
        body: [
          L(
            "In lattes and bottled drinks, ube brings colour and a mild sweetness that pairs well with coconut, vanilla and milk. Because natural anthocyanin colour shifts with pH, confirm the shade in your actual formula — and, for RTD, across the full shelf life, not just at fill.",
            "In Lattes und abgefüllten Getränken bringt Ube Farbe und eine milde Süße, die gut zu Kokos, Vanille und Milch passt. Da natürliche Anthocyanfarbe sich mit dem pH-Wert verändert, prüfen Sie den Farbton in Ihrer tatsächlichen Rezeptur — und bei RTD über die gesamte Haltbarkeit, nicht nur beim Abfüllen.",
            "En lattes y bebidas embotelladas, el ube aporta color y un dulzor suave que combina bien con coco, vainilla y leche. Como el color de la antocianina natural cambia con el pH, confirme el tono en su fórmula real — y, para RTD, a lo largo de toda la vida útil, no solo al llenar.",
            "Dans les lattes et boissons en bouteille, l'ube apporte couleur et douceur légère, qui s'accordent au coco, à la vanille et au lait. Comme la couleur des anthocyanes naturelles varie avec le pH, confirmez la teinte dans votre formule réelle — et, pour le RTD, sur toute la durée de conservation, pas seulement au remplissage.",
            "W latte i napojach butelkowanych ube wnosi kolor i łagodną słodycz, dobrze komponującą się z kokosem, wanilią i mlekiem. Ponieważ kolor naturalnego antocyjanu zmienia się z pH, potwierdź odcień w rzeczywistej recepturze — a w RTD przez cały okres przydatności, nie tylko przy napełnianiu.",
            "在拿鐵與瓶裝飲品中，ube 帶來色澤與淡淡甜味，與椰子、香草和牛奶都很搭。由於天然花青素的顏色會隨 pH 值變化，請在你的實際配方中確認色調——對即飲產品，更要涵蓋整個保存期，而非僅在灌裝時。",
          ),
        ],
      },
      {
        heading: L("Bakery and frozen", "Backwaren und Tiefkühlware", "Bollería y congelados", "Boulangerie et surgelés", "Wypieki i mrożonki", "烘焙與冷凍"),
        body: [
          L(
            "In bakery and viennoiserie the colour holds through the oven better than many natural purples; in ice cream and gelato it delivers both colour and flavour without a synthetic aftertaste. Dose to the intensity you want, then hold that dose as a written spec so every production run matches.",
            "In Backwaren und Viennoiserie hält die Farbe den Ofen besser aus als viele natürliche Violetttöne; in Eis und Gelato liefert sie Farbe und Geschmack ohne synthetischen Nachgeschmack. Dosieren Sie auf die gewünschte Intensität und halten Sie diese Dosis als schriftliche Spezifikation fest, damit jede Produktion übereinstimmt.",
            "En bollería y viennoiserie el color aguanta el horno mejor que muchos morados naturales; en helado y gelato aporta color y sabor sin regusto sintético. Dosifique a la intensidad deseada y fije esa dosis como especificación escrita para que cada producción coincida.",
            "En boulangerie et viennoiserie, la couleur tient au four mieux que beaucoup de violets naturels ; en glace et gelato, elle apporte couleur et goût sans arrière-goût synthétique. Dosez à l'intensité voulue, puis figez cette dose en spécification écrite pour que chaque production corresponde.",
            "W wypiekach i viennoiserie kolor znosi piekarnik lepiej niż wiele naturalnych fioletów; w lodach i gelato daje kolor i smak bez syntetycznego posmaku. Dozuj do żądanej intensywności, a potem ustal tę dawkę jako pisemną specyfikację, aby każda produkcja była zgodna.",
            "在烘焙與維也納麵包中，其色澤耐烤程度優於許多天然紫色；在冰淇淋與義式冰淇淋中，能同時提供色澤與風味且無合成後味。依所需濃度用量，並將該用量固定為書面規格，讓每批生產一致。",
          ),
        ],
      },
      {
        heading: L("What to lock down before you scale", "Was vor dem Skalieren festzulegen ist", "Qué fijar antes de escalar", "Ce qu'il faut verrouiller avant de passer à l'échelle", "Co ustalić przed skalowaniem", "擴產前該鎖定什麼"),
        body: [
          L(
            "Agree the target colour and particle size, get a Certificate of Analysis per batch, and choose a supplier who can keep colour and flavour consistent order after order. Natural ingredients vary — the value is in a partner who controls that variation, documents it, and can scale from sample to full container.",
            "Vereinbaren Sie Zielfarbe und Partikelgröße, holen Sie ein Analysenzertifikat pro Charge und wählen Sie einen Lieferanten, der Farbe und Geschmack Bestellung für Bestellung konstant hält. Natürliche Zutaten variieren — der Wert liegt in einem Partner, der diese Variation steuert, dokumentiert und von der Probe bis zum ganzen Container skalieren kann.",
            "Acuerde el color objetivo y el tamaño de partícula, obtenga un Certificado de Análisis por lote y elija un proveedor que mantenga color y sabor constantes pedido tras pedido. Los ingredientes naturales varían — el valor está en un socio que controla esa variación, la documenta y puede escalar de muestra a contenedor completo.",
            "Convenez la couleur cible et la granulométrie, obtenez un certificat d'analyse par lot et choisissez un fournisseur capable de garder couleur et goût constants commande après commande. Les ingrédients naturels varient — la valeur réside dans un partenaire qui maîtrise cette variation, la documente et peut passer de l'échantillon au conteneur complet.",
            "Ustal docelowy kolor i wielkość cząstek, uzyskaj Certyfikat Analizy dla każdej partii i wybierz dostawcę, który utrzyma kolor i smak stałe zamówienie po zamówieniu. Naturalne składniki się różnią — wartość tkwi w partnerze, który kontroluje tę zmienność, dokumentuje ją i potrafi skalować od próbki do pełnego kontenera.",
            "議定目標色澤與粒徑、取得每批的分析證明（COA），並選擇能逐單維持色澤與風味一致的供應商。天然原料本有差異——價值在於能掌控並記錄該差異、且能從樣品擴至整櫃的夥伴。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: L("Uses", "Anwendungen", "Usos", "Usages", "Zastosowania", "用途"), value: L("Lattes / RTD, bakery, ice cream, confectionery", "Lattes / RTD, Backwaren, Eis, Konfekt", "Lattes / RTD, bollería, helado, confitería", "Lattes / RTD, boulangerie, glace, confiserie", "Latte / RTD, wypieki, lody, cukiernictwo", "拿鐵／即飲、烘焙、冰淇淋、糖果") },
      { label: L("Colour", "Farbe", "Color", "Couleur", "Kolor", "色澤"), value: L("pH-sensitive natural anthocyanin — test in formula", "pH-empfindliches natürliches Anthocyan — in Rezeptur testen", "Antocianina natural sensible al pH — probar en fórmula", "Anthocyane naturelle sensible au pH — tester en formule", "Antocyjan naturalny wrażliwy na pH — testuj w recepturze", "對 pH 敏感的天然花青素——請於配方中測試") },
      { label: L("Dosage", "Dosierung", "Dosis", "Dosage", "Dozowanie", "用量"), value: L("To target colour/flavour; fix as a spec", "Auf Zielfarbe/-geschmack; als Spezifikation festlegen", "A color/sabor objetivo; fijar como especificación", "À la couleur/au goût cible ; figer en spécification", "Do docelowego koloru/smaku; ustalić jako specyfikację", "依目標色澤／風味；固定為規格") },
      { label: L("MOQ", "MOQ", "MOQ", "MOQ", "MOQ", "起訂量"), value: L("25 kg → full container", "25 kg → ganzer Container", "25 kg → contenedor completo", "25 kg → conteneur complet", "25 kg → pełny kontener", "25 公斤 → 整櫃") },
      { label: L("Documentation", "Dokumentation", "Documentación", "Documentation", "Dokumentacja", "文件"), value: L("COA + Verification Record™ per batch", "COA + Verification Record™ pro Charge", "COA + Verification Record™ por lote", "COA + Verification Record™ par lot", "COA + Verification Record™ na partię", "每批 COA + Verification Record™") },
    ],
    faqs: [
      {
        q: L("How much ube powder should I use?", "Wie viel Ube-Pulver sollte ich verwenden?", "¿Cuánto ube en polvo debo usar?", "Quelle quantité de poudre d'ube utiliser ?", "Ile ube w proszku użyć?", "我該用多少 ube 粉？"),
        a: L(
          "It depends on the target colour and flavour intensity and your base, so dose to your desired shade in the actual formula, then fix that as a repeatable spec. Order a sample to dial it in before scaling.",
          "Das hängt von Zielfarbe, Geschmacksintensität und Ihrer Basis ab — dosieren Sie also auf den gewünschten Farbton in der tatsächlichen Rezeptur und legen Sie das als wiederholbare Spezifikation fest. Bestellen Sie ein Muster, um es vor dem Skalieren einzustellen.",
          "Depende del color objetivo, la intensidad de sabor y su base, así que dosifique al tono deseado en la fórmula real y fíjelo como especificación repetible. Pida una muestra para ajustarlo antes de escalar.",
          "Cela dépend de la couleur cible, de l'intensité de goût et de votre base ; dosez donc à la teinte voulue dans la formule réelle, puis figez-la en spécification reproductible. Commandez un échantillon pour l'ajuster avant de passer à l'échelle.",
          "Zależy to od docelowego koloru, intensywności smaku i twojej bazy, więc dozuj do żądanego odcienia w rzeczywistej recepturze, a potem ustal to jako powtarzalną specyfikację. Zamów próbkę, aby dopracować przed skalowaniem.",
          "這取決於目標色澤、風味濃度與你的基底，因此請在實際配方中調到想要的色調，再固定為可重複的規格。擴產前先訂樣品來微調。",
        ),
      },
      {
        q: L("Will the purple colour survive baking and freezing?", "Übersteht die lila Farbe Backen und Gefrieren?", "¿El color morado sobrevive al horneado y la congelación?", "La couleur pourpre résiste-t-elle à la cuisson et à la congélation ?", "Czy fioletowy kolor przetrwa pieczenie i mrożenie?", "紫色能耐烘烤與冷凍嗎？"),
        a: L(
          "Ube's natural anthocyanin colour holds through the oven and freezer better than many natural purples, but it shifts with pH — always confirm it in your own recipe and across shelf life.",
          "Ubes natürliche Anthocyanfarbe hält Ofen und Gefrierschrank besser aus als viele natürliche Violetttöne, verändert sich aber mit dem pH-Wert — bestätigen Sie sie stets in Ihrem eigenen Rezept und über die Haltbarkeit.",
          "El color de antocianina natural del ube aguanta el horno y el congelador mejor que muchos morados naturales, pero cambia con el pH — confírmelo siempre en su propia receta y a lo largo de la vida útil.",
          "La couleur d'anthocyane naturelle de l'ube tient au four et au congélateur mieux que beaucoup de violets naturels, mais elle varie avec le pH — confirmez-la toujours dans votre propre recette et sur la durée de conservation.",
          "Naturalny antocyjanowy kolor ube znosi piekarnik i zamrażarkę lepiej niż wiele naturalnych fioletów, ale zmienia się z pH — zawsze potwierdź go we własnym przepisie i przez okres przydatności.",
          "Ube 的天然花青素色澤耐烘烤與冷凍的表現優於許多天然紫色，但會隨 pH 變化——請務必在你自己的配方中並跨越保存期確認。",
        ),
      },
      {
        q: L("Can you supply a consistent colour at volume?", "Können Sie eine konstante Farbe im großen Maßstab liefern?", "¿Pueden suministrar un color constante a volumen?", "Pouvez-vous fournir une couleur constante au volume ?", "Czy możecie dostarczyć stały kolor przy dużych ilościach?", "你們能在大量時供應一致的色澤嗎？"),
        a: L(
          "Yes — we screen and document colour and particle size per batch, so the spec stays consistent across repeat orders.",
          "Ja — wir prüfen und dokumentieren Farbe und Partikelgröße pro Charge, sodass die Spezifikation über Folgeaufträge konstant bleibt.",
          "Sí — controlamos y documentamos el color y el tamaño de partícula por lote, de modo que la especificación se mantiene constante en pedidos repetidos.",
          "Oui — nous contrôlons et documentons la couleur et la granulométrie par lot, de sorte que la spécification reste constante sur les commandes répétées.",
          "Tak — badamy i dokumentujemy kolor oraz wielkość cząstek dla każdej partii, więc specyfikacja pozostaje stała przy kolejnych zamówieniach.",
          "可以——我們逐批檢驗並記錄色澤與粒徑，使規格在重複訂單間維持一致。",
        ),
      },
    ],
    relatedProducts: ["ube"],
  },

  {
    slug: "matcha-superfood-wholesale-demand-report-2026",
    date: "2026-07-30",
    author: "Wanjin",
    readingMins: 6,
    hero: "/photos/hero-shade-nets.jpg",
    heroAlt: E("Shade-grown tea gardens — the origin of matcha supply"),
    category: E("Report"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Matcha & superfood wholesale: the 2026 demand & sourcing report"),
    metaTitle: E("Matcha & Superfood Wholesale — 2026 Demand & Sourcing Report"),
    metaDescription: E("How much demand sits behind matcha, ube, lion's mane and hibiscus — and the sourcing standards (MOQ, lab testing, incoterms) behind supplying them at scale. Original 2026 data."),
    dek: E("What buyers are searching for across matcha and superfood powders — and the B2B sourcing standards behind meeting that demand. Original 2026 data from Superfoods Partners."),
    lede: E("Consumer demand for matcha and superfood powders is large and still rising — matcha alone draws over 3.3 million searches a month worldwide, with functional mushrooms and botanicals close behind — yet the wholesale side that supplies it, and the tencha price surge now reshaping it, stays largely opaque. This report looks at both: where demand is heading, and what is happening to supply."),
    sections: [
      {
        heading: E("Demand is broad, not niche"),
        body: [
          E("Matcha has crossed fully into the mainstream — it now draws over 3.3 million searches a month worldwide — and the category runs far beyond it, with functional mushrooms like lion's mane and botanicals like hibiscus each pulling six-figure monthly demand. Consumer appetite for these ingredients is broad and durable."),
          E("It is also still climbing. Worldwide search interest in matcha rose about 18% in 2026 versus 2025, and ube — the clean-label natural purple moving from Filipino kitchens onto global menus — about 63% (Google Trends). Demand is building, not levelling off."),
        ],
      },
      {
        heading: E("What it means for brands and manufacturers"),
        body: [
          E("Demand this size means the question is no longer whether to carry matcha or a superfood powder, but how to source it reliably. That is where the market is thin: buyers routinely struggle with inconsistent colour and flavour batch to batch, unclear minimums, and missing documentation when auditors ask. The opportunity sits with supply that is single-origin, lab-tested and documented — where a consistent spec is guaranteed, not hoped for."),
        ],
      },
      {
        heading: E("The tencha squeeze — why matcha is getting expensive"),
        body: [
          E("Behind every tin of matcha is tencha, the shade-grown leaf it is milled from. Tencha has risen roughly 80–90% versus last year's harvest, according to Superfoods Partners' sourcing desk — a jump that flows straight through to finished matcha and is pushing consistent supply out of reach for many buyers."),
          E("The driver is demand. Tencha farms set the price, and with global matcha demand up sharply year over year they are raising it, while harvest conditions add further swing. That is exactly why leaning on a single country is a risk — it leaves a buyer fully exposed to one harvest and one price. Working directly with farms, and sourcing across more than one origin, is how we build back some control over price and production rather than simply passing the increase on."),
        ],
      },
      {
        heading: E("The sourcing standards behind supply"),
        body: [
          E("Meeting that demand at scale runs on a few concrete standards. Orders typically start at 25 kg and run to a full container, with samples first so buyers approve the material before committing. Lead times run 2–4 weeks, on FOB, CIF or DDP terms. And every batch should carry a full lab panel and documentation — the difference between a good sample and a supply you can build a product line on."),
        ],
      },
      {
        heading: E("Methodology"),
        body: [
          E("Demand figures are drawn from worldwide Google search data, 2026. Year-over-year interest is Google Trends relative search interest (worldwide, 2026 versus 2025, year to date) — an index of interest, not absolute volume. Tencha and matcha price movement is reported by Superfoods Partners' sourcing desk versus the prior harvest. Sourcing standards reflect our operating practice as a B2B sourcing partner. Figures are indicative of demand, trend and process — not a price quotation."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Matcha demand"), value: E("3.3M+ searches / month (worldwide)") },
      { label: E("Matcha interest"), value: E("+18% YoY (2026 vs 2025)") },
      { label: E("Tencha price"), value: E("+80–90% vs last harvest") },
      { label: E("Ube interest"), value: E("+63% YoY (2026 vs 2025)") },
      { label: E("Source"), value: E("Google Trends · worldwide · 2026") },
    ],
    tables: [
      {
        title: "Demand & price trends, year over year",
        columns: ["Signal", "Change", "Basis"],
        rows: [
          ["Matcha — search interest", "+18%", "2026 vs 2025, worldwide (Google Trends)"],
          ["Ube — search interest", "+63%", "2026 vs 2025, worldwide (Google Trends)"],
          ["Tencha — price", "+80–90%", "vs last year's harvest (SFP sourcing desk)"],
        ],
        note: "Search interest is a relative index (Google Trends), not absolute volume. Tencha price movement per Superfoods Partners' sourcing desk.",
      },
      {
        title: "B2B sourcing standards",
        columns: ["Parameter", "Standard"],
        rows: [
          ["Minimum order (MOQ)", "From 25 kg to a full container"],
          ["Lead time", "2–4 weeks"],
          ["Incoterms", "FOB / CIF / DDP"],
          ["Lab testing (every batch)", "Pesticide residue, heavy metals, microbiology, radiation"],
          ["Certifications", "JAS, EU & USDA Organic; HACCP; FSSC 22000"],
          ["Documentation", "Certificate of Analysis + Verification Record per batch"],
          ["Sampling", "Samples before bulk — approve material before scaling"],
        ],
        note: "Superfoods Partners operating standards, 2026.",
      },
    ],
    faqs: [
      {
        q: E("Where does the demand data come from?"),
        a: E("Demand figures are drawn from worldwide Google search data, including Google Trends, in 2026. Tencha and matcha price movement is reported by our own sourcing desk; sourcing standards reflect our operating practice."),
      },
      {
        q: E("Can I cite this report?"),
        a: E("Yes — please do. Journalists, analysts and buyers are welcome to cite these figures with attribution to Superfoods Partners and a link to this page. For the underlying detail or a comment, contact us."),
      },
    ],
    relatedProducts: ["matcha", "ube", "lions-mane"],
  },
  {
    slug: "ube-vs-taro-vs-purple-sweet-potato",
    date: "2026-10-26",
    updated: "2026-12-17",
    author: "Wanjin",
    readingMins: 7,
    hero: "/products/ube.jpg",
    heroAlt: EZ("Ube purple yam powder, milled to a naturally violet colour", "Ube 紫山藥粉，研磨成天然紫色"),
    category: EZ("Ingredient guide", "原料指南"),
    authorRole: EZ("Supply chain & sourcing", "供應鏈與採購"),
    title: EZ("Ube vs taro vs purple sweet potato: how to tell them apart when you source", "Ube、芋頭與紫薯有何不同？採購時如何分辨"),
    metaTitle: EZ("Ube vs Taro vs Yam vs Purple Sweet Potato: Differences", "Ube 中文是什麼？紫山藥 vs 芋頭 vs 紫薯差別"),
    metaDescription: EZ("Ube (紫山藥, purple yam, Dioscorea alata) is not taro or a sweet potato (紫薯). How ube, taro and yam differ and what to check on a spec.", "Ube 中文是紫山藥（Dioscorea alata），不是芋頭，也不是紫薯。了解 ube、芋頭、山藥與紫薯的差異，以及採購時規格書要確認什麼。"),
    dek: EZ("Three purple-to-lilac roots are sold under overlapping names. For a manufacturer the difference decides colour, flavour and what the label can say.", "三種紫色到淡紫色的根莖類，常以重疊的名稱販售。對製造商而言，這些差異決定了色澤、風味，以及標示上能寫什麼。"),
    lede: EZ("Ube, taro and purple sweet potato are three different plants. Ube is a purple yam (Dioscorea alata), taro is a corm (Colocasia esculenta), and purple sweet potato is a sweet potato (Ipomoea batatas). Only ube combines a vivid natural violet with a soft, vanilla-like sweetness, so when you buy ube powder the botanical name on the specification is the first thing to check.", "Ube、芋頭與紫薯是三種不同的植物。Ube 是紫山藥（Dioscorea alata），芋頭是球莖（Colocasia esculenta），紫薯是甘薯（Ipomoea batatas）。只有 ube 同時具備鮮豔的天然紫色與柔和的香草般甜味，因此採購 ube 粉時，規格書上的學名是第一個要確認的項目。"),
    sections: [
      {
        heading: EZ("Three plants, three families", "三種植物，三個科別"),
        body: [
          EZ("The names get mixed up because all three are starchy roots that can turn up in desserts and drinks, and because retailers use \"purple yam\", \"purple sweet potato\" and \"taro\" loosely. Botanically they are not close. Ube is a true yam, Dioscorea alata. Taro is Colocasia esculenta, a corm from the arum family. Purple sweet potato is Ipomoea batatas, the same species as the orange sweet potato, grown in purple-fleshed varieties.", "名稱之所以混淆，是因為三者都是富含澱粉的根莖類，都會出現在甜點與飲品中，加上零售商常常隨意使用「紫山藥」、「紫薯」與「芋頭」這些說法。在植物學上，三者的親緣並不接近。Ube 是真正的山藥，學名 Dioscorea alata。芋頭是 Colocasia esculenta，屬於天南星科的球莖。紫薯是 Ipomoea batatas，與橘色地瓜是同一個物種，只是栽培成紫色果肉的品種。"),
          EZ("This matters beyond vocabulary. The three differ in how they taste, how they colour a product and how they are described on an ingredient list. Treating them as interchangeable is the most common reason a formulation does not look or taste the way the brief intended.", "這不只是用詞問題。三者的風味、為產品上色的效果，以及在成分表上的寫法都不一樣。把它們當成可互換的原料，是配方做出來的顏色或味道與需求不符的最常見原因。"),
        ],
      },
      {
        heading: EZ("Colour and flavour: what each one gives you", "色澤與風味：各自能帶來什麼"),
        body: [
          EZ("Ube is the one people picture when they think of a purple dessert: a clean, naturally violet colour and a soft sweetness often described as vanilla-like. It is the reason ube has moved from Filipino kitchens onto cafe and bakery menus worldwide.", "一想到紫色甜點，大家腦中浮現的就是 ube：乾淨、天然的紫色，以及常被形容為香草般的柔和甜味。這也是 ube 從菲律賓的廚房走進世界各地咖啡館與烘焙店菜單的原因。"),
          EZ("Taro is milder. Its flesh is typically white to pale, sometimes with a greyish-lilac flecking, and its flavour is subtle and starchy. It is a good ingredient for texture, but it will not deliver a vivid purple on its own. Purple sweet potato can be deeply coloured, but it tastes like a sweet potato, more earthy than ube, and the shade varies by variety.", "芋頭較為溫和。果肉通常是白色至淡色，有時帶有灰紫色的斑點，風味細緻而偏澱粉感。它很適合用來增添口感，但單靠芋頭無法呈現鮮明的紫色。紫薯的顏色可以很深，但吃起來是地瓜的味道，比 ube 更帶泥土味，色調也會因品種而異。"),
          EZ("If your brief is a bright, natural violet with a soft, sweet profile, that is the case for ube. If the brief is a mild, creamy base, taro may be the better fit. Say which you want before you ask a supplier for a quote.", "如果你的需求是明亮的天然紫色與柔和的甜味，那就是 ube 的適用情境。如果需求是溫和綿密的基底，芋頭可能更合適。向供應商詢價之前，請先說明你要的是哪一種。"),
        ],
      },
      {
        heading: EZ("Yam, sweet potato, taro: sorting out the names", "山藥、地瓜、芋頭：把名稱釐清"),
        body: [
          EZ("Is ube a sweet potato? No. Is ube a yam? Yes: ube is a true yam, the species Dioscorea alata, which is why it is also sold as purple yam. A true yam belongs to the genus Dioscorea. A sweet potato (Ipomoea batatas) is a different plant altogether, from the morning glory family, and taro (Colocasia esculenta) is a third.", "Ube 是地瓜嗎？不是。Ube 是山藥嗎？是的：ube 是真正的山藥，學名 Dioscorea alata，所以也被稱為紫山藥。真正的山藥屬於薯蕷屬（Dioscorea）。地瓜（Ipomoea batatas）則完全是另一種植物，屬於旋花科，而芋頭（Colocasia esculenta）是第三種。"),
          EZ("The word \"yam\" adds to the confusion. In North America, orange-fleshed sweet potatoes are often sold as \"yams\", although they are sweet potatoes. A true yam is a different root. So when someone searches for ube vs yam vs sweet potato vs taro, the answer is that ube is the true yam of the group, and the other three names refer to other plants.", "「yam」這個英文字也讓人更困惑。在北美，橘色果肉的地瓜常被賣成「yam」，但它們其實是地瓜。真正的山藥是另一種根莖。所以當有人搜尋 ube vs yam vs sweet potato vs taro 時，答案是：ube 是這幾者之中真正的山藥，其餘三個名稱指的是其他植物。"),
          EZ("Names differ between languages too. In Chinese-language markets ube is 紫山藥 (also called 大薯), while 紫薯 is purple sweet potato. In Indonesian and Malay, \"ubi\" is a general word for tuber, so a purple \"ubi\" there is not automatically ube. Whatever the language, the botanical name on the specification settles which plant you are buying.", "不同語言的名稱也不同。在中文市場，ube 是紫山藥（也稱大薯），而紫薯指的是紫色的地瓜。在印尼語與馬來語中，「ubi」是塊根類的通稱，因此當地所說的紫色「ubi」不一定就是 ube。無論哪種語言，以規格書上的學名為準，才能確定你買的是哪一種植物。"),
        ],
      },
      {
        heading: EZ("What to check on the spec", "規格書要確認什麼"),
        body: [
          EZ("Because the common names overlap, the safest control is the botanical name. A specification for ube powder should state Dioscorea alata as the source. If it says only \"purple yam\" or \"purple potato\", ask which plant it is and have the answer written on the document that ships with the batch.", "由於俗名彼此重疊，最穩妥的把關方式就是學名。Ube 粉的規格書應註明 Dioscorea alata 為來源。如果上面只寫「紫山藥」或「紫色馬鈴薯」，請詢問究竟是哪一種植物，並要求把答案寫在隨批次出貨的文件上。"),
          EZ("Naming differs by language too. In Chinese-language markets ube is written 紫山藥 (purple yam), while 紫薯 refers to purple sweet potato, so a translated spec can quietly change the ingredient. If you source for more than one market, keep the botanical name on every version.", "不同語言的稱呼也不同。在中文市場，ube 寫作紫山藥，而紫薯指的是紫色的地瓜，因此翻譯過的規格書可能不知不覺就換了原料。如果你要供應多個市場，每個版本都請保留學名。"),
          EZ("The rest is the usual discipline for any powder: approve a sample in your own recipe, compare colour and particle size from lot to lot, and ask for a certificate of analysis for the batch you receive.", "其餘就是任何粉類原料的標準做法：在自己的配方中核可樣品、逐批比較色澤與粒徑，並要求提供所收批次的分析證明書。"),
        ],
      },
      {
        heading: EZ("How we supply ube, taro and blends", "我們如何供應 ube、芋頭與混合粉"),
        body: [
          EZ("We supply all three routes: ube powder, taro powder and blends. Which one is right depends on the application, so we start from your brief (a vivid violet, a mild creamy base or something in between) and recommend the material, then send samples to approve in your own recipe.", "我們三種都能供應：ube 粉、芋頭粉與混合粉。哪一種合適取決於應用，所以我們從你的需求出發（鮮明的紫色、溫和綿密的基底，或介於兩者之間），推薦合適的原料，再寄送樣品，讓你在自己的配方中確認。"),
          EZ("Our ube powder is milled from mature purple yam (Dioscorea alata). We manage supply at origin in the Philippines and China, offering organic from China and conventional from both, and every batch is screened and documented before it ships with a certificate of analysis and a Verification Record. The specification and application notes are on our ube product page, and the label behind it is Pure Ube Partners, our ube specialist label.", "我們的 ube 粉以成熟的紫山藥（Dioscorea alata）研磨而成。我們在菲律賓與中國管理原產地供應，有機品來自中國，常規品兩地皆可供應，每個批次在出貨前都經過篩選並附上文件，包含分析證明書與 Verification Record。規格與應用說明請見我們的 ube 產品頁，其背後的品牌是 Pure Ube Partners，也就是我們的 ube 專業品牌。"),
          EZ("For the wider picture, our guides cover what ube powder is and how it is used in bakery, ready-to-drink and ice cream.", "想了解更完整的內容，我們的指南涵蓋了什麼是 ube 粉，以及它在烘焙、即飲飲品與冰淇淋中的用法。"),
        ],
      },
    ],
    keyFacts: [
      { label: EZ("Ube", "Ube"), value: EZ("Purple yam, Dioscorea alata", "紫山藥，Dioscorea alata") },
      { label: EZ("Taro", "芋頭"), value: EZ("Corm, Colocasia esculenta", "球莖，Colocasia esculenta") },
      { label: EZ("Purple sweet potato", "紫薯"), value: EZ("Ipomoea batatas, purple-fleshed varieties", "Ipomoea batatas，紫色果肉品種") },
      { label: EZ("Chinese names", "中文名稱"), value: EZ("Ube: 紫山藥 (purple yam), 大薯; purple sweet potato: 紫薯", "Ube：紫山藥、大薯；紫色地瓜：紫薯") },
      { label: EZ("Ube colour", "Ube 色澤"), value: EZ("Naturally violet, no artificial dye", "天然紫色，不含人工色素") },
      { label: EZ("Ube flavour", "Ube 風味"), value: EZ("Soft, vanilla-like sweetness", "柔和、香草般的甜味") },
      { label: EZ("Our ube origins", "我們的 ube 產地"), value: EZ("Philippines and China", "菲律賓與中國") },
      { label: EZ("Per batch", "每個批次"), value: EZ("Certificate of analysis + Verification Record", "分析證明書 + Verification Record") },
    ],
    tables: [
      {
        title: "Ube, taro and purple sweet potato compared",
        columns: ["", "Ube", "Taro", "Purple sweet potato"],
        rows: [
          ["Botanical name", "Dioscorea alata", "Colocasia esculenta", "Ipomoea batatas"],
          ["Type of plant", "Yam", "Corm", "Sweet potato"],
          ["Colour", "Vivid violet", "White to pale, lilac flecks", "Purple, varies by variety"],
          ["Flavour", "Soft, vanilla-like sweetness", "Mild, starchy", "Sweet, earthy"],
        ],
        note: "General botanical and sensory descriptions; individual lots and varieties vary.",
      },
    ],
    faqs: [
      {
        q: EZ("Is ube the same as taro?", "Ube 和芋頭一樣嗎？"),
        a: EZ("No. Ube is a purple yam (Dioscorea alata); taro is a different plant, a corm (Colocasia esculenta), with milder flavour and a paler flesh.", "不一樣。Ube 是紫山藥（Dioscorea alata）；芋頭是另一種植物，屬於球莖（Colocasia esculenta），風味較溫和，果肉也較淡。"),
      },
      {
        q: EZ("Is ube the same as purple sweet potato?", "Ube 和紫薯一樣嗎？"),
        a: EZ("No. Purple sweet potato is Ipomoea batatas, a sweet potato. Ube is a yam, Dioscorea alata, with a different flavour and a more vivid violet.", "不一樣。紫薯是 Ipomoea batatas，是一種地瓜。Ube 是山藥（Dioscorea alata），風味不同，紫色也更鮮明。"),
      },
      {
        q: EZ("Is ube the same as purple yam?", "Ube 就是紫山藥嗎？"),
        a: EZ("Yes. Ube is the Filipino name for the purple yam Dioscorea alata, and \"purple yam powder\" and \"ube powder\" generally refer to the same ingredient. Confirm the botanical name on the spec.", "是的。Ube 是菲律賓人對紫山藥 Dioscorea alata 的稱呼，「紫山藥粉」與「ube 粉」通常指的是同一種原料。請在規格書上確認學名。"),
      },
      {
        q: EZ("Is ube a sweet potato?", "Ube 是地瓜嗎？"),
        a: EZ("No. Ube is a yam (Dioscorea alata). A sweet potato is Ipomoea batatas, a different plant with a different flavour. Purple sweet potato and ube can look alike, but they are not the same ingredient.", "不是。Ube 是山藥（Dioscorea alata）。地瓜是 Ipomoea batatas，是不同的植物，風味也不同。紫薯和 ube 看起來可能相似，但並不是同一種原料。"),
      },
      {
        q: EZ("Is ube a type of yam?", "Ube 是山藥的一種嗎？"),
        a: EZ("Yes. Ube is a true yam, the species Dioscorea alata, which is why it is also called purple yam. In North America the word \"yam\" is often used for orange sweet potatoes, which are a different plant.", "是的。Ube 是真正的山藥，物種為 Dioscorea alata，所以才被稱為紫山藥。在北美，「yam」這個字常用來指橘色的地瓜，但那是另一種植物。"),
      },
      {
        q: EZ("What is ube called in Chinese?", "Ube 的中文怎麼說？"),
        a: EZ("Ube is usually written 紫山藥 (purple yam) or 大薯 in Chinese. The word 紫薯 means purple sweet potato, so a spec translated into Chinese should keep the botanical name Dioscorea alata.", "Ube 在中文裡通常寫作紫山藥或大薯。紫薯一詞指的是紫色地瓜，所以翻譯成中文的規格書應保留學名 Dioscorea alata。"),
      },
      {
        q: EZ("Does ube taste like taro?", "Ube 吃起來像芋頭嗎？"),
        a: EZ("Not quite. Ube is soft and sweet with a vanilla-like note, while taro is milder and more starchy. Ube also gives a much more vivid violet colour than taro does.", "不太像。Ube 柔和香甜，帶有香草般的氣息，而芋頭較為溫和、澱粉感較重。Ube 帶來的紫色也比芋頭鮮明得多。"),
      },
      {
        q: EZ("How do I know a supplier is selling real ube?", "如何確認供應商賣的是真正的 ube？"),
        a: EZ("Ask for the botanical name (Dioscorea alata) on the specification and the certificate of analysis, and approve a sample for colour and flavour before ordering.", "請在規格書與分析證明書上要求註明學名（Dioscorea alata），並在下單前核可樣品的色澤與風味。"),
      },
      {
        q: EZ("Do you supply taro powder and blends as well as ube?", "除了 ube，你們也供應芋頭粉與混合粉嗎？"),
        a: EZ("Yes. Alongside ube powder we supply taro powder and blends, and recommend the right one for your application before you order.", "是的。除了 ube 粉，我們也供應芋頭粉與混合粉，並在你下單前，針對你的應用推薦合適的選擇。"),
      },
      {
        q: EZ("Is purple sweet potato the same as taro?", "紫薯和芋頭一樣嗎？"),
        a: EZ("No. Purple sweet potato is Ipomoea batatas, a sweet potato from the morning glory family. Taro is Colocasia esculenta, a corm from the arum family. They are different plants with a different flavour and flesh, and neither is ube (Dioscorea alata).", "不一樣。紫薯是 Ipomoea batatas，屬於旋花科的地瓜；芋頭是 Colocasia esculenta，屬於天南星科的球莖。兩者是不同的植物，風味與果肉也不同，而且都不是 ube（Dioscorea alata）。"),
      },
      {
        q: EZ("What is the difference between yam, taro and sweet potato?", "山藥、芋頭和地瓜有什麼不同？"),
        a: EZ("A true yam belongs to the genus Dioscorea, taro (Colocasia esculenta) is a corm, and a sweet potato (Ipomoea batatas) comes from the morning glory family. In North America orange-fleshed sweet potatoes are often sold as \"yams\", although they are sweet potatoes. Ube is a true yam, Dioscorea alata.", "真正的山藥屬於薯蕷屬（Dioscorea），芋頭（Colocasia esculenta）是球莖，地瓜（Ipomoea batatas）則來自旋花科。在北美，橘色果肉的地瓜常被稱為「yam」，但它們其實是地瓜。Ube 是真正的山藥，學名 Dioscorea alata。"),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "ube-latte-cafe-menus-formulating-with-ube-powder",
    date: "2026-11-02",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: E("Ube purple yam powder, milled for lattes, bakery and ready-to-drink"),
    category: E("Formulation"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Ube latte for cafe menus: formulating with ube powder"),
    metaTitle: E("Ube Latte Formulation — Using Ube Powder in Cafe Menus"),
    metaDescription: E("How to build an ube latte with ube powder: dispersion, colour, sweetness and sampling, plus what a cafe or beverage brand should ask a supplier before scaling."),
    dek: E("Ube latte is one of the most searched purple drinks in the world. Here is how to formulate it with powder, and what to settle before it goes on a menu."),
    lede: E("To make a consistent ube latte, use a finely milled ube powder, disperse it into a smooth paste with a little warm liquid before adding milk, and test colour and sweetness in the exact milk you serve. Ube powder is milled from purple yam (Dioscorea alata) and is naturally violet and caffeine-free, so it works on its own or alongside espresso."),
    sections: [
      {
        heading: E("Why ube latte works on a menu"),
        body: [
          E("Ube latte draws roughly 8,100 searches a month in the United States, with ube drink, ube coffee and ube syrup each near 3,600 and ube milk tea around 1,300 (Google Ads keyword data, United States). Customers already know what they want to order; the work for a cafe or beverage brand is delivering it the same way every time."),
          E("That consistency is the argument for powder. A powder gives you a fixed spec to approve once and reorder against, instead of recipes that change with each batch of home-made purple yam paste."),
        ],
      },
      {
        heading: E("Start with the powder: fineness and colour"),
        body: [
          E("Two properties decide how a powder behaves in a drink: how finely it is milled and how clean its colour is. A fine, even powder disperses smoothly and leaves no grit; a coarse one settles at the bottom of the cup. Our ube powder is milled from mature purple yam (Dioscorea alata) for a clean, naturally violet colour and a soft, vanilla-like sweetness, with no artificial dye."),
          E("Approve a sample in your own recipe before you commit to volume, and ask that later lots are matched against it. Colour is the first thing customers notice, so compare lot to lot under the same light."),
        ],
      },
      {
        heading: E("Building the drink: dispersion, milk and heat"),
        body: [
          E("The simplest method is to whisk the powder into a smooth paste with a small amount of warm water or milk first, then add the rest of the milk and steam or pour over ice. Adding dry powder straight into a large volume of cold liquid is what causes clumps."),
          E("Test the powder in every base you plan to serve. Dairy, oat, soy and other plant milks differ in protein, fat and acidity, and those differences can change how a drink looks and feels. Try hot and iced versions separately, and note how the colour holds if a drink sits before it is served."),
          E("For sweetness, remember that ube already brings its own soft sweetness. Build the recipe from the powder first and add sweetener last, tasting as you go, rather than copying a recipe written for a different ingredient."),
        ],
      },
      {
        heading: E("Pairing with coffee and tea"),
        body: [
          E("Because ube powder is caffeine-free, it can stand alone as a purple latte for guests who avoid caffeine, or be paired with espresso for an ube coffee. If you want a milder, creamier base instead of a vivid violet, taro is the other route, and blends can combine properties. Tell us the drink you are building and we will recommend the right material rather than assume one product fits every menu."),
        ],
      },
      {
        heading: E("What to ask a supplier before you scale"),
        body: [
          E("Ask for the botanical name on the specification (Dioscorea alata), a certificate of analysis for every batch, and the origin of the lot. We manage supply at origin in the Philippines and China, with organic from China and conventional from both, and every batch ships with a certificate of analysis and a Verification Record. Ube powder is packed from 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers, so a single cafe and a national chain can start from the same spec."),
          E("Details on the powder are on our ube product page, and the label behind it is Pure Ube Partners. For the botanical differences between ube, taro and purple sweet potato, see our guide on telling them apart."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Purple yam, Dioscorea alata") },
      { label: E("Colour and flavour"), value: E("Naturally violet, soft vanilla-like sweetness") },
      { label: E("Caffeine"), value: E("Caffeine-free") },
      { label: E("Origins"), value: E("Philippines and China") },
      { label: E("Grades"), value: E("Organic (China) and conventional") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("How do you make an ube latte with ube powder?"),
        a: E("Whisk the powder into a smooth paste with a little warm water or milk, then add the rest of the milk and serve hot or over ice. Sweeten last, after tasting, because ube is already lightly sweet."),
      },
      {
        q: E("Does ube powder contain caffeine?"),
        a: E("No. Ube powder is caffeine-free. It can be served on its own or combined with espresso for an ube coffee."),
      },
      {
        q: E("Can ube powder be used in plant milks?"),
        a: E("Yes, but test each base you plan to serve, because dairy and plant milks differ and can change colour and texture. Approve a sample in your own recipe before scaling."),
      },
      {
        q: E("Do you only supply ube?"),
        a: E("No. We also supply taro powder and blends. Tell us the application and we recommend the right material."),
      },
      {
        q: E("Can I get a sample before ordering?"),
        a: E("Yes. We send samples first so you can approve colour, flavour and mixing behaviour before you commit to volume."),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "what-does-ube-taste-like-ube-flavor-guide",
    date: "2026-11-09",
    updated: "2026-12-17",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: ED("Ube purple yam powder, the ingredient behind real ube flavour", "Ube-Pulver aus lila Yamswurzel, die Zutat hinter dem echten Ube-Geschmack"),
    category: ED("Ingredient guide", "Zutaten-Ratgeber"),
    authorRole: ED("Supply chain & sourcing", "Beschaffung"),
    title: ED("What does ube taste like? A flavour guide for product developers", "Wie schmeckt Ube? Ein Geschmacksleitfaden für Produktentwickler"),
    metaTitle: ED("What Does Ube Taste Like? Ube Flavor Guide for B2B", "Wie schmeckt Ube? Ube-Geschmack für B2B erklärt"),
    metaDescription: ED("Ube tastes soft, sweet and vanilla-like with a coconut note. How it differs from taro and purple sweet potato, and how to use it in drinks and bakery.", "Ube schmeckt weich, süß und vanilleartig mit Kokosnote. Wie er sich von Taro und lila Süßkartoffel unterscheidet und wie Sie ihn in Getränken einsetzen."),
    dek: ED("\"Ube flavor\" is searched tens of thousands of times a month, yet the word covers very different things. Here is what the ingredient itself tastes like and how to build it into a product.", "Nach „Ube flavor“ wird jeden Monat zehntausendfach gesucht, doch das Wort steht für sehr Unterschiedliches. Hier steht, wie die Zutat selbst schmeckt und wie Sie den Geschmack in ein Produkt bringen."),
    lede: ED("Ube tastes soft and sweet, with a vanilla-like character and a gentle coconut note, and only a mild earthiness underneath. That is the flavour of ube powder made from purple yam (Dioscorea alata). It is quieter than its colour suggests, which is the main thing a product developer needs to plan for.", "Ube schmeckt weich und süß, mit einem vanilleartigen Charakter und einer sanften Kokosnote, darunter nur eine milde Erdigkeit. Das ist der Geschmack von Ube-Pulver aus lila Yamswurzel (Dioscorea alata). Er ist leiser, als seine Farbe vermuten lässt, und genau darauf muss sich ein Produktentwickler einstellen."),
    sections: [
      {
        heading: ED("What ube tastes like", "Wie Ube schmeckt"),
        body: [
          ED("The usual description is a soft, rounded sweetness with vanilla-like and nutty tones, sometimes compared to coconut, and a faint earthy base that reminds people it is a root. It is not sharp, fruity or bitter, which is why it sits comfortably in milk-based drinks, custards and baked goods.", "Üblicherweise beschrieben wird eine weiche, runde Süße mit vanilleartigen und nussigen Tönen, manchmal mit Kokosnuss verglichen, und eine feine erdige Basis, die daran erinnert, dass es eine Wurzel ist. Ube schmeckt nicht scharf, fruchtig oder bitter, weshalb er sich gut in Milchgetränken, Cremes und Backwaren einfügt."),
          ED("Interest in the flavour is large. In US search data, \"ube flavor\" draws roughly 27,000 searches a month, \"what does ube taste like\" roughly 14,800 and \"ube extract\" roughly 9,900 (Google Ads keyword data, United States). Many of those people have only met ube as a colour or as a menu name, so a product that tastes the way the name promises has an advantage.", "Das Interesse am Geschmack ist groß. In den USA suchen laut Google-Ads-Keyworddaten rund 27.000 Menschen pro Monat nach „ube flavor“ und rund 14.800 nach „what does ube taste like“; in Deutschland sind es rund 880 für „Ube Geschmack“. Viele von ihnen kennen Ube bisher nur als Farbe oder als Namen auf der Speisekarte, deshalb hat ein Produkt, das so schmeckt, wie der Name verspricht, einen Vorteil."),
        ],
      },
      {
        heading: ED("Ube flavour is not one thing", "Ube-Geschmack ist nicht einheitlich"),
        body: [
          ED("\"Ube flavored\" on a label can mean different things. Some products rely on added flavourings and colours to imitate the idea of ube; others get colour and flavour from the purple yam itself. If your brief is a product that tastes and looks like ube because it contains ube, the specification should name the ingredient, purple yam (Dioscorea alata), and say what form it comes in.", "„Mit Ube-Geschmack“ kann auf einem Etikett Unterschiedliches bedeuten. Manche Produkte verlassen sich auf zugesetzte Aromen und Farbstoffe, um die Idee von Ube nachzuahmen; andere beziehen Farbe und Geschmack aus der lila Yamswurzel selbst. Wenn Ihr Briefing ein Produkt verlangt, das nach Ube schmeckt und aussieht, weil es Ube enthält, sollte die Spezifikation die Zutat nennen, lila Yamswurzel (Dioscorea alata), und angeben, in welcher Form sie geliefert wird."),
          ED("We supply ube as a powder milled from the yam. It is a food ingredient with a documented origin, not a flavouring, and the flavour you get depends on how much you use and what you pair it with.", "Wir liefern Ube als Pulver, das aus der Yamswurzel gemahlen wird. Es ist eine Lebensmittelzutat mit dokumentierter Herkunft und kein Aroma, und der Geschmack, den Sie erhalten, hängt davon ab, wie viel Sie verwenden und womit Sie ihn kombinieren."),
        ],
      },
      {
        heading: ED("Ube compared with taro and purple sweet potato", "Ube im Vergleich mit Taro und lila Süßkartoffel"),
        body: [
          ED("The three are often confused, and they taste different. Ube is the sweetest and most vanilla-like of the three. Taro is milder and more starchy, with a subtle nutty flavour. Purple sweet potato tastes like a sweet potato, more earthy and less vanilla-like than ube, and its colour varies by variety.", "Die drei werden oft verwechselt, und sie schmecken unterschiedlich. Ube ist von den dreien am süßesten und am vanilleartigsten. Taro ist milder und stärkehaltiger, mit einem feinen nussigen Geschmack. Lila Süßkartoffel schmeckt wie eine Süßkartoffel, erdiger und weniger vanilleartig als Ube, und ihre Farbe variiert je nach Sorte."),
          ED("None of this makes one better. It means the right choice follows the brief: a sweet, vanilla-leaning purple points to ube, a mild creamy base can point to taro, and some applications suit a blend. Tell us what you are making and we will recommend the material.", "Nichts davon macht eine Zutat besser. Es bedeutet, dass die richtige Wahl dem Briefing folgt: Ein süßes, vanillebetontes Violett spricht für Ube, eine milde cremige Basis kann für Taro sprechen, und manche Anwendungen eignen sich für eine Mischung. Sagen Sie uns, was Sie herstellen, und wir empfehlen das passende Material."),
        ],
      },
      {
        heading: ED("Building the flavour into a product", "Den Geschmack in ein Produkt einbauen"),
        body: [
          ED("Plan for the fact that colour and flavour do not scale together. A little ube powder can make a product look strongly purple while the taste stays mild, so judge flavour by tasting, not by colour. Build the recipe around the powder first, and add sweetener last, because ube already brings its own sweetness.", "Planen Sie ein, dass Farbe und Geschmack nicht gemeinsam skalieren. Wenig Ube-Pulver kann ein Produkt stark violett aussehen lassen, während der Geschmack mild bleibt, beurteilen Sie den Geschmack deshalb durch Probieren und nicht nach der Farbe. Bauen Sie das Rezept zuerst um das Pulver auf und fügen Sie den Süßstoff zuletzt hinzu, denn Ube bringt seine eigene Süße mit."),
          ED("Ube pairs naturally with milk, coconut and vanilla, and those partners lift the flavour rather than cover it. Natural colour can shift with acidity, so test in the exact base, whether that is dairy, a plant milk, a batter or a filling, and check how both colour and flavour hold after heat, freezing or storage.", "Ube passt von Natur aus zu Milch, Kokos und Vanille, und diese Partner heben den Geschmack hervor, statt ihn zu überdecken. Die natürliche Farbe kann sich mit der Säure verändern, testen Sie deshalb in der genauen Basis, ob Milchprodukt, Pflanzendrink, Teig oder Füllung, und prüfen Sie, wie Farbe und Geschmack nach Hitze, Einfrieren oder Lagerung halten."),
        ],
      },
      {
        heading: ED("What to specify when you source", "Was Sie beim Einkauf festlegen sollten"),
        body: [
          ED("Ask for the botanical name (Dioscorea alata), the origin, and a certificate of analysis for each batch, then approve a sample in your own recipe before you scale. We manage supply at origin in the Philippines and China, with organic from China and conventional from both, and every batch ships with a certificate of analysis and a Verification Record.", "Fordern Sie den botanischen Namen (Dioscorea alata), die Herkunft und ein Analysezertifikat für jede Charge an und geben Sie ein Muster in Ihrem eigenen Rezept frei, bevor Sie hochskalieren. Wir steuern die Versorgung im Ursprung auf den Philippinen und in China, mit Bio aus China und konventioneller Ware aus beiden Ländern, und jede Charge wird mit Analysezertifikat und Verification Record geliefert."),
          ED("The powder is on our ube product page, and the label behind it is Pure Ube Partners. For lattes, see our guide on formulating an ube latte for cafe menus, and for the botanical differences, our guide to ube, taro and purple sweet potato.", "Das Pulver finden Sie auf unserer Ube-Produktseite, und die Marke dahinter ist Pure Ube Partners. Für Lattes lesen Sie unseren Leitfaden zur Entwicklung eines Ube Latte für Café-Karten, und zu den botanischen Unterschieden unseren Leitfaden zu Ube, Taro und lila Süßkartoffel."),
        ],
      },
    ],
    keyFacts: [
      { label: ED("Flavour", "Geschmack"), value: ED("Soft, sweet, vanilla-like, mild coconut note", "Weich, süß, vanilleartig, milde Kokosnote") },
      { label: ED("Source", "Quelle"), value: ED("Purple yam, Dioscorea alata", "Lila Yamswurzel, Dioscorea alata") },
      { label: ED("Colour", "Farbe"), value: ED("Naturally violet, no artificial dye", "Natürlich violett, ohne künstlichen Farbstoff") },
      { label: ED("Caffeine", "Koffein"), value: ED("Caffeine-free", "Koffeinfrei") },
      { label: ED("Pairs with", "Passt zu"), value: ED("Milk, coconut, vanilla", "Milch, Kokos, Vanille") },
      { label: ED("Origins", "Herkunft"), value: ED("Philippines and China", "Philippinen und China") },
      { label: ED("Per batch", "Pro Charge"), value: ED("Certificate of analysis + Verification Record", "Analysezertifikat + Verification Record") },
    ],
    faqs: [
      {
        q: ED("What does ube taste like?", "Wie schmeckt Ube?"),
        a: ED("Ube tastes soft and sweet with a vanilla-like character, a gentle coconut note and a mild earthy base. It is quieter than its vivid purple colour suggests.", "Ube schmeckt weich und süß, mit vanilleartigem Charakter, einer sanften Kokosnote und einer milden erdigen Basis. Er ist leiser, als seine lebhafte violette Farbe vermuten lässt."),
      },
      {
        q: ED("Does ube taste like taro?", "Schmeckt Ube wie Taro?"),
        a: ED("No. Ube is sweeter and more vanilla-like; taro is milder, more starchy and subtly nutty. They are different plants.", "Nein. Ube ist süßer und vanilleartiger; Taro ist milder, stärkehaltiger und fein nussig. Es sind unterschiedliche Pflanzen."),
      },
      {
        q: ED("Does ube taste like purple sweet potato?", "Schmeckt Ube wie lila Süßkartoffel?"),
        a: ED("Not quite. Purple sweet potato tastes like a sweet potato, more earthy; ube is a yam with a softer, more vanilla-like sweetness.", "Nicht ganz. Lila Süßkartoffel schmeckt wie eine Süßkartoffel, erdiger; Ube ist eine Yamswurzel mit einer weicheren, vanilleartigeren Süße."),
      },
      {
        q: ED("Is ube powder the same as ube flavoring?", "Ist Ube-Pulver dasselbe wie Ube-Aroma?"),
        a: ED("No. Ube powder is milled from the purple yam itself and gives colour and flavour as a food ingredient. Flavourings are a different product type, so check what a label or spec actually lists.", "Nein. Ube-Pulver wird aus der lila Yamswurzel selbst gemahlen und liefert als Lebensmittelzutat Farbe und Geschmack. Aromen sind eine andere Produktart, prüfen Sie deshalb, was ein Etikett oder eine Spezifikation tatsächlich aufführt."),
      },
      {
        q: ED("Which material is right for my product?", "Welches Material passt zu meinem Produkt?"),
        a: ED("It depends on the application. We supply ube, taro and blends, so tell us what you are making and we recommend the right material.", "Das hängt von der Anwendung ab. Wir liefern Ube, Taro und Mischungen. Sagen Sie uns, was Sie herstellen, und wir empfehlen das passende Material."),
      },
      {
        q: ED("Does ube taste like coconut?", "Schmeckt Ube nach Kokos?"),
        a: ED("Not as a flavour of its own. Ube is often described as soft and sweet with vanilla-like and nutty tones, sometimes compared to coconut, and it pairs naturally with milk, coconut and vanilla.", "Nicht als eigener Geschmack. Ube wird oft als weich und süß mit vanilleartigen und nussigen Tönen beschrieben, manchmal mit Kokos verglichen, und passt von Natur aus zu Milch, Kokos und Vanille."),
      },
      {
        q: ED("Is ube sweet?", "Ist Ube süß?"),
        a: ED("Yes, ube has a soft, rounded sweetness of its own. When you formulate with ube powder, build the recipe around the powder first and add sweetener last.", "Ja, Ube hat eine weiche, runde Eigensüße. Wenn Sie mit Ube-Pulver formulieren, bauen Sie das Rezept zuerst um das Pulver auf und geben Sie das Süßungsmittel zuletzt dazu."),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "ube-milk-tea-boba-ube-powder-for-bubble-tea-shops",
    date: "2026-11-12",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: E("Ube purple yam powder for milk tea and boba drinks"),
    category: E("Formulation"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Ube milk tea and boba: sourcing ube powder for bubble tea shops"),
    metaTitle: E("Ube Milk Tea & Boba — Ube Powder for Bubble Tea Shops"),
    metaDescription: E("How a bubble tea shop or drink brand can source ube powder for ube milk tea and boba: consistency across outlets, formulation, what to test and what documents to ask for."),
    dek: E("Ube milk tea and ube boba are standing orders on many bubble tea menus. The hard part is making them taste and look the same in every outlet."),
    lede: E("For ube milk tea and boba, a bubble tea shop needs an ube powder that dissolves cleanly, gives a stable violet colour and tastes the same lot after lot. Our ube powder is milled from purple yam (Dioscorea alata), is naturally violet and caffeine-free, and ships with a certificate of analysis for every batch, so one approved sample can become the standard for every outlet."),
    sections: [
      {
        heading: E("Why ube is on tea-shop menus"),
        body: [
          E("Ube is one of the most recognisable purple drinks. In US search data, \"ube boba\" draws roughly 1,600 searches a month, \"ube milk tea\" roughly 1,300 and \"ube bubble tea\" roughly 260, while \"bubble tea supplier\" draws roughly 1,000 (Google Ads keyword data, United States). Customers ask for it by name, and shops and drink brands are looking for a reliable source."),
          E("A tea shop does not sell a single drink. It sells the same drink at many counters, on many days, made by many people. That is why the supplier question matters as much as the recipe."),
        ],
      },
      {
        heading: E("Consistency across outlets is the real brief"),
        body: [
          E("A powder gives a shop a fixed specification: approve one sample, then reorder against it. Ask that every later lot is matched to the approved sample for colour, flavour and fineness, and compare lots side by side before they reach the outlets."),
          E("Our ube powder is milled from mature purple yam (Dioscorea alata) for a clean, naturally violet colour and a soft, vanilla-like sweetness, with no artificial dye. We manage supply at origin in the Philippines and China, and every batch is screened and documented before it ships."),
        ],
      },
      {
        heading: E("Formulating ube milk tea and boba"),
        body: [
          E("Dissolution comes first. Test how the powder behaves in your actual process: hot water, cold water, a pre-mixed base, a shaker. Mixing the powder into a smooth paste or base before it meets the rest of the drink is the usual way to avoid clumps, and it is worth confirming on a sample, not a production run."),
          E("Then test the whole drink. Milk or non-dairy creamer, sweetener and ice all change how ube reads in the cup, and toppings such as tapioca pearls change how sweet the drink needs to be. Because ube already brings its own soft sweetness, add sweetener last and taste as you go."),
          E("Watch the colour with acidic ingredients. Natural colour can shift with acidity, so if a drink combines ube with fruit or a tart tea, check the shade before and after it sits."),
        ],
      },
      {
        heading: E("Ube, taro and tea powders on one menu"),
        body: [
          E("Many tea shops run more than one purple or creamy flavour. Ube gives a vivid violet with a vanilla-like sweetness; taro gives a milder, creamier base. We supply ube, taro and blends, and we also supply tea powders such as jasmine, oolong and earl grey. Tell us the drink you are building and we will recommend the right material for it, rather than assume one product fits every menu."),
        ],
      },
      {
        heading: E("What to ask for before you scale"),
        body: [
          E("Ask for the botanical name on the specification (Dioscorea alata), the origin of the lot, and a certificate of analysis for each batch. Ours ship with a certificate of analysis and a Verification Record. Ube powder is packed from 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers, with organic from China and conventional from both origins."),
          E("We send samples first so you can approve flavour, colour and mixing before you commit to volume. You can request one through our contact page. More on the powder is on our ube product page, and the label behind it is Pure Ube Partners."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Purple yam, Dioscorea alata") },
      { label: E("Colour and flavour"), value: E("Naturally violet, soft vanilla-like sweetness") },
      { label: E("Caffeine"), value: E("Caffeine-free") },
      { label: E("Origins"), value: E("Philippines and China") },
      { label: E("Grades"), value: E("Organic (China) and conventional") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What do I need to make ube milk tea with powder?"),
        a: E("A finely milled ube powder, a base to disperse it into smoothly, your milk or creamer and sweetener. Add sweetener last, because ube is already lightly sweet, and approve a sample in your own recipe."),
      },
      {
        q: E("Can ube powder be used for ube boba?"),
        a: E("Yes. Ube powder is used for the drink base. Test it with your toppings and sweetness level, since pearls and other toppings change how sweet the drink needs to be."),
      },
      {
        q: E("How do I keep ube milk tea consistent across outlets?"),
        a: E("Approve one sample, ask that every later lot is matched to it, and compare lots before they reach outlets. A certificate of analysis for each batch documents what you receive."),
      },
      {
        q: E("Do you only supply ube?"),
        a: E("No. We also supply taro powder, blends and tea powders such as jasmine, oolong and earl grey. Tell us the drink and we recommend the right material."),
      },
      {
        q: E("How do I request a sample?"),
        a: E("Use our contact page. We send samples first so you can approve colour, flavour and mixing behaviour before you order volume."),
      },
    ],
    relatedProducts: ["ube", "jasmine-tea-powder", "oolong-tea-powder", "earl-grey-tea-powder"],
  },
  {
    slug: "buying-ube-powder-wholesale-buyers-checklist",
    date: "2026-11-16",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: E("Ube purple yam powder, supplied in bulk with documentation per batch"),
    category: E("Buyer's guide"),
    authorRole: E("Supply chain & sourcing"),
    title: E("How to buy ube powder wholesale: a buyer's checklist"),
    metaTitle: E("Buy Ube Powder Wholesale — B2B Buyer's Checklist"),
    metaDescription: E("What to specify, ask for and check when buying ube powder in bulk: botanical name, origin and grade, certificate of analysis, packaging, samples, lead time and Incoterms."),
    dek: E("Ube powder is easy to find and hard to compare. This is the short list a manufacturer or brand should settle before ordering in bulk."),
    lede: E("To buy ube powder wholesale, specify the botanical name (Dioscorea alata), the origin and grade, and the packaging, ask for a certificate of analysis for every batch, and approve a sample in your own recipe before ordering volume. A reliable supplier can state all of this in writing, ship from a 1 kg sample to a full container, and quote lead time and Incoterms upfront."),
    sections: [
      {
        heading: E("Who searches for this, and what they need"),
        body: [
          E("Wholesale searches for ube powder are specific rather than large. In US data, \"ube powder bulk\" draws roughly 40 searches a month, \"ube powder wholesale\" roughly 20 and \"ube powder supplier\" roughly 10, yet the advertising cost for those terms is among the highest in the category (Google Ads keyword data, United States). The people typing them are buyers: bakeries, drink brands, ice cream and dessert manufacturers who already know they want ube."),
          E("What they need is a supplier who answers the practical questions before they are asked: what exactly is in the bag, where it was grown, how it is documented, and how it ships."),
        ],
      },
      {
        heading: E("Write the specification first"),
        body: [
          E("Start with the plant. A specification for ube powder should name purple yam, Dioscorea alata, as the source, because \"purple yam\", \"purple potato\" and \"taro\" are used loosely and describe different plants. Then state the form (a fine powder), the colour you expect (a clean, naturally violet shade with no added dye) and the grade you need, organic or conventional."),
          E("Our ube powder is milled from mature purple yam with a soft, vanilla-like sweetness, and is caffeine-free. Specify fineness for how you will use it: a drink needs a powder that disperses smoothly, while a filling or batter has different needs. Approve a sample in your own recipe and ask that later lots are matched to it."),
        ],
      },
      {
        heading: E("Origin and grade"),
        body: [
          E("We manage supply at origin in the Philippines and China. Organic ube comes from China, conventional ube from both origins, so the grade you choose tells you where it is grown. Ask which origin your lot comes from and write it into the purchase terms, so that a change of origin is a conversation and not a surprise."),
          E("Our ube range carries JAS Organic, EU Organic, USDA Organic, Rainforest Alliance, HACCP and FSSC 22000 certifications, as listed on the product page. Which of these applies depends on the grade and origin of the lot, so ask for the certificate that matches the lot you are buying."),
        ],
      },
      {
        heading: E("Documents, samples and shipping"),
        body: [
          E("Ask for a certificate of analysis for every batch, not a single generic document. Every batch of ours is screened and documented before it ships, with a certificate of analysis and a Verification Record. Check that the batch number on the document matches the bag."),
          E("Ordering runs from a 1 kg (2.2 lb) foil bag to 25 kg (55 lb) cartons and full containers, so a pilot and a production run can use the same spec. Lead time is typically 2 to 4 weeks, on FOB, CIF or DDP terms, and a lab report and quote usually follow within 48 hours of your request. Buyers in Hong Kong can also source ube powder from local stock in Tsuen Wan; details are on our Hong Kong page."),
        ],
      },
      {
        heading: E("Red flags, and when ube is not the answer"),
        body: [
          E("Be cautious of a quote that does not name the botanical species, cannot say where the powder was grown, offers no batch-level documentation, or promises a violet that comes from added colour rather than the yam. Any of these is a reason to ask more questions before you order."),
          E("Ube is also not the only purple or creamy option. We supply taro and blends too, and we recommend the material that fits the application. Tell us what you are making and we will advise. More detail on the powder is on our ube product page, and the label behind it is Pure Ube Partners."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Purple yam, Dioscorea alata") },
      { label: E("Origins"), value: E("Philippines and China") },
      { label: E("Grades"), value: E("Organic (China) and conventional (both)") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Lead time"), value: E("2 to 4 weeks, typically") },
      { label: E("Incoterms"), value: E("FOB, CIF or DDP") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What should be on an ube powder specification?"),
        a: E("The botanical name (Dioscorea alata), the form, colour, fineness, grade (organic or conventional), origin and packaging, plus the documents that come with each batch."),
      },
      {
        q: E("Where does your ube powder come from?"),
        a: E("The Philippines and China. Organic ube comes from China; conventional ube is available from both origins."),
      },
      {
        q: E("What documents come with each batch?"),
        a: E("A certificate of analysis and a Verification Record, and every batch is screened before it ships."),
      },
      {
        q: E("How is ube powder packed and shipped?"),
        a: E("From 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers. Lead time is typically 2 to 4 weeks, on FOB, CIF or DDP terms."),
      },
      {
        q: E("Can I try a sample before ordering in bulk?"),
        a: E("Yes. We send samples first so you can approve colour, flavour and mixing behaviour before you commit to volume."),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "ube-powder-natural-purple-colour-clean-label",
    date: "2026-11-23",
    updated: "2026-12-03",
    author: "Fannie",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: E("Ube purple yam powder, milled to a naturally violet colour"),
    category: E("Formulation"),
    authorRole: E("Sourcing"),
    title: E("Ube powder as a natural purple colour: what to specify and test"),
    metaTitle: E("Ube Powder as a Natural Purple Colour: Spec & Test Guide"),
    metaDescription: E("Using ube powder as a natural purple colour? What to specify, how pH, heat and light change the shade, and how to test colour in your own product."),
    dek: E("A natural purple is easy to ask for and harder to hold in a real product. This is what a formulator should specify, and test, before ube goes into production."),
    lede: E("Ube powder gives food and drinks a natural violet colour because it is milled from purple yam (Dioscorea alata), not coloured with a dye. To use it as a purple colour, specify the botanical name and a colour you have approved on a sample, then test the shade in your own recipe, because pH, heat, light and the other ingredients all change how purple it looks."),
    sections: [
      {
        heading: E("Where the colour comes from"),
        body: [
          E("The violet of ube is part of the tuber itself. It comes from natural pigments in the purple yam, which is why ube powder can colour a drink or a dessert without an artificial dye on the label. Good powder is milled from mature yam, dried and screened so that colour and particle size stay consistent from lot to lot."),
          E("Interest in a natural purple is real but specific. In US search data, \"natural purple food coloring\" and \"natural purple food dye\" each draw roughly 320 searches a month, \"natural food coloring powder\" roughly 480 and \"ube color\" roughly 720 (Google Ads keyword data, United States). The people behind those searches are product developers who want a purple that fits a clean ingredient list."),
        ],
      },
      {
        heading: E("Ube powder is an ingredient, not an isolated colour"),
        body: [
          E("This is the first thing to settle. Ube powder is a milled food, so it brings more than colour: a soft, vanilla-like sweetness, some body and starch, and a particle that has to disperse in your base. That suits products where ube should be tasted and seen, such as lattes, ice cream, bakery and fillings."),
          E("If a brief only needs a faint purple tint with no flavour, a concentrated colourant behaves differently from a powder. Decide which you need before you compare suppliers, and say so in the brief. Our guide to how ube powder is used in bakery, drinks and ice cream shows where the flavour is an advantage."),
        ],
      },
      {
        heading: E("What changes the shade in your product"),
        body: [
          E("Purple pigments of this kind react to their surroundings, so the same powder can look different in two products. The main factors are worth testing one by one:"),
          E("pH. Acidity pushes the colour towards red or pink, and an alkaline base can push it towards blue or grey-green. Baking soda, some mineral-rich water and acidic fruit layers are common reasons a batch drifts."),
          E("Heat and time. Long baking, hot filling and pasteurisation can fade or dull the colour. Compare the shade before and after your real process, not only at the mixing stage."),
          E("Light and storage. Light and warm storage can change a finished product over its shelf life, so keep a retained sample and look at it again after the period you plan to sell."),
          E("The rest of the recipe. Milk, plant-based drinks, fat, sugar and other powders all change the background colour. A cup of ube latte looks different from the same powder in a bakery batter."),
        ],
      },
      {
        heading: E("What to specify and ask for"),
        body: [
          E("Because colour is the point, write it down. State the botanical name, Dioscorea alata, so you know which plant you are buying, and read our guide to ube vs taro vs purple sweet potato if a spec says only \"purple yam\" or \"purple potato\". Then agree three things in writing: the form and fineness of the powder, the grade (organic or conventional), and a colour reference approved on a sample lot that later lots are compared against."),
          E("Ask which documents come with each batch. For our ube powder every batch is screened and documented before it ships, with a certificate of analysis and a Verification Record. Our buyer's checklist for ube powder lists the rest of what to ask."),
        ],
      },
      {
        heading: E("How to test colour in your own product"),
        body: [
          E("Start with a sample, not a quote. Make your actual recipe, at your actual pH and process, with the sample powder, and judge it the way your customer will see it: in the cup, on the slice, in the pack."),
          E("Then stress it. Run the full heat step, check the shade again after the shelf life you plan, and compare two or three lots side by side so you know how much lot-to-lot variation your recipe tolerates. Keep a physical retained sample for each approved lot. If the shade drifts, adjust the dose or the recipe pH first, and talk to us about the application: we can recommend the right material and tell you what we know about how it behaves."),
        ],
      },
      {
        heading: E("Labelling and market notes"),
        body: [
          E("How a purple ingredient is declared, and whether it is treated as a food ingredient or as a colour, depends on the market and on how you use it. Check this with your regulatory contact for each country you sell in. We can send the batch documentation that supports that conversation."),
          E("We manage supply at origin in the Philippines and China. Organic ube comes from China, and conventional ube is available from both origins. The specification and application notes are on our ube product page, and the specialist label behind it is Pure Ube Partners."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Colour source"), value: E("Purple yam (Dioscorea alata), no artificial dye") },
      { label: E("Form"), value: E("Fine violet powder") },
      { label: E("Origin"), value: E("Philippines and China") },
      { label: E("Grades"), value: E("Organic (China) and conventional (both origins)") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("Can ube powder be used as a natural purple food colouring?"),
        a: E("Yes, ube powder gives a natural violet colour because it is milled from purple yam. It is a food ingredient, so it also adds flavour and body. Test the shade in your own recipe, because pH, heat and light affect it."),
      },
      {
        q: E("Why does an ube product turn blue or grey?"),
        a: E("The pigments in ube respond to pH. An alkaline base, for example from baking soda, can shift the colour towards blue or grey-green, while acidity pushes it towards red or pink. Check the pH of your recipe."),
      },
      {
        q: E("Is ube powder the same as a purple colourant?"),
        a: E("No. Ube powder is a milled food, so it brings flavour, sweetness and some body along with colour. A concentrated colourant behaves differently. Choose based on whether you want ube character or only a tint."),
      },
      {
        q: E("What should I specify for colour on an ube powder?"),
        a: E("The botanical name (Dioscorea alata), form and fineness, grade, and a colour reference approved on a sample lot that later lots are compared against, plus the documents that ship with each batch."),
      },
      {
        q: E("Can I test ube powder before ordering in bulk?"),
        a: E("Yes. We send samples first so you can approve colour, flavour and mixing behaviour in your own recipe before you commit to volume."),
      },
      {
        q: E("What colour is ube?"),
        a: E("Ube is naturally purple, from light lavender to deep violet. The exact shade depends on the yam, the process and the pH and ingredients of your recipe, so approve it in your own product."),
      },
      {
        q: E("What gives ube its colour?"),
        a: E("The colour comes from natural pigments in the purple yam itself, not from an added dye. Ube powder is milled from the dried yam, so it keeps that colour in a form you can dose into drinks and foods."),
      },
      {
        q: E("Can ube replace artificial purple food colouring?"),
        a: E("Where an ube flavour and some body are welcome, yes: it gives a natural purple without artificial dye. It is a food ingredient, not an isolated colourant, so test the dose and the shade, and use a concentrated colourant only if you need a tint with no flavour."),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "ube-halaya-to-scale-ube-powder-dessert-production",
    date: "2026-11-26",
    updated: "2026-12-03",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/ube.jpg",
    heroAlt: E("Ube purple yam powder, milled to a naturally violet colour"),
    category: E("Formulation"),
    authorRole: E("Supply chain & sourcing"),
    title: E("From ube halaya to scale: using ube powder in commercial dessert production"),
    metaTitle: E("Ube Halaya at Scale: Using Ube Powder in Production"),
    metaDescription: E("How to move ube halaya from a kitchen recipe to commercial production with ube powder: pilot batches, texture, colour, fillings and what to ask a supplier."),
    dek: E("Halaya is easy to make in a kitchen and harder to repeat in a factory. This is how producers move from fresh tuber to a consistent powder-based process."),
    lede: E("To make ube halaya at commercial scale, many producers work from ube powder instead of fresh tuber, because powder gives a consistent colour, a stable raw material and predictable dosing. The method stays close to the traditional one (cook the ube with milk, sugar and fat), but you set the powder-to-liquid ratio in pilot batches, control water and cooking time, and approve colour and texture lot by lot."),
    sections: [
      {
        heading: E("What halaya is, and why it is hard to scale from fresh"),
        body: [
          E("Ube halaya is a Filipino dessert jam, traditionally made by cooking mashed ube with milk, sugar and butter until it is thick and glossy. It is both a dessert in its own right and a base for ice cream, cakes, fillings and sweets. Interest is large: in US search data, \"ube halaya\" draws roughly 49,500 searches a month and \"ube halaya recipe\" roughly 18,100 (Google Ads keyword data, United States), though most of those searches come from home cooks rather than manufacturers."),
          E("A home kitchen can absorb the variation of fresh tuber. A production line cannot. Fresh ube can differ from lot to lot in moisture, colour and sweetness, and it has to be peeled, boiled and mashed before it is even in the pot. Each of those steps adds labour, waste and variation, and each makes the finished halaya harder to repeat."),
        ],
      },
      {
        heading: E("What changes when you work from powder"),
        body: [
          E("Ube powder is milled from dried purple yam (Dioscorea alata), so the raw material arrives dry, fine and consistent. The work moves from preparing a tuber to hydrating a powder: you combine the powder with liquid, bring it to temperature and cook it out until the texture is right."),
          E("Three points deserve attention. First, dispersion: sift the powder and add it to the liquid in a controlled way so it does not lump. Second, water: the ratio of powder to liquid sets the final texture and solids, so fix it in your pilot batches and weigh it on every run. Third, heat and time: the starch in the powder thickens as it cooks, so cooking time and stirring affect body and gloss. Ube powder is a food ingredient, not an isolated colour, so it also contributes flavour and body to the halaya."),
        ],
      },
      {
        heading: E("A pilot batch checklist"),
        body: [
          E("Before you scale, run small batches that answer the questions production will ask:"),
          E("Ratio. Test two or three powder-to-liquid ratios and write down the texture each gives when hot, at fill temperature and after cooling."),
          E("Colour. Agree a colour reference on an approved sample lot and compare later batches against it. pH, heat and light all change the shade, so check the colour after the full cooking and filling process, not only in the pot."),
          E("Texture over time. Look at the halaya after storage in your actual pack, because starch-based textures can change as the product sets."),
          E("Application fit. Test the halaya in the product it is going into, whether that is a filling, a swirl or a spread, and bake or freeze it if the product will be baked or frozen."),
        ],
      },
      {
        heading: E("Beyond halaya: where the same base goes"),
        body: [
          E("Once the halaya works, it opens several applications for dessert and bakery producers: fillings for pastries, buns and viennoiserie, layers for cheesecake and cakes, swirls for ice cream and gelato, and centres for confectionery. Each has its own demands on texture and bake or freeze stability, so run the application test for every use rather than assuming one recipe fits all."),
          E("Our guides cover the wider range of uses, from bakery, ready-to-drink and ice cream to the flavour of ube and how to hold its colour."),
        ],
      },
      {
        heading: E("What to specify and ask your supplier"),
        body: [
          E("Write down the botanical name, Dioscorea alata, so you know which plant you are buying, then agree the fineness of the powder, the grade (organic or conventional) and a colour reference. Ask which documents come with each batch and approve a sample in your own process before ordering volume."),
          E("We manage supply at origin in the Philippines and China. Organic ube comes from China, and conventional ube is available from both origins. Packaging runs from 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers, and every batch is screened and documented before it ships, with a certificate of analysis and a Verification Record. The specification and application notes are on our ube product page."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Purple yam (Dioscorea alata)") },
      { label: E("Form"), value: E("Fine violet powder") },
      { label: E("Origin"), value: E("Philippines and China") },
      { label: E("Grades"), value: E("Organic (China) and conventional (both origins)") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What is ube halaya?"),
        a: E("Ube halaya is a Filipino dessert jam, traditionally made by cooking mashed ube with milk, sugar and butter until thick and glossy. It is eaten on its own and used in cakes, ice cream, fillings and sweets."),
      },
      {
        q: E("Can you make ube halaya from ube powder?"),
        a: E("Yes. Producers can combine ube powder with liquid, sugar and fat and cook it out to the right texture. Set the powder-to-liquid ratio in pilot batches, because it decides the final texture."),
      },
      {
        q: E("Why use ube powder instead of fresh ube at scale?"),
        a: E("Powder arrives dry, fine and consistent, so you avoid peeling, boiling and mashing and the lot-to-lot variation of fresh tuber. It also makes dosing and colour easier to control."),
      },
      {
        q: E("How do I keep the colour of ube halaya stable?"),
        a: E("Agree a colour reference on an approved sample lot and check each batch against it. pH, heat and light change the shade, so test the colour after your full process and over the shelf life."),
      },
      {
        q: E("Can I test ube powder before ordering in bulk?"),
        a: E("Yes. We send samples first so you can approve colour, flavour and mixing behaviour in your own recipe before you commit to volume."),
      },
      {
        q: E("What is ube halaya made of?"),
        a: E("Ube halaya is traditionally made by cooking mashed ube (purple yam) with milk, sugar and butter until thick and glossy. Recipes vary, and some use condensed or evaporated milk or coconut milk. At production scale, many makers work from ube powder instead of fresh tuber."),
      },
      {
        q: E("Is ube halaya the same as ube jam?"),
        a: E("They are closely related. Halaya is the Filipino name for a thick, sweet spread made from cooked ube, and \"ube jam\" is the English term often used for the same or a similar product. Texture and recipe differ by producer, so check the specification when you source."),
      },
      {
        q: E("What can you make with ube halaya?"),
        a: E("Ube halaya is eaten on its own and used as a filling for pastries, buns and cakes, a layer in cheesecake, a swirl in ice cream and gelato, and a centre for confectionery. Each use needs its own texture and bake or freeze test."),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "hibiscus-powder-beverages-acidity-colour-formulation",
    date: "2026-11-30",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/hibiscus.webp",
    heroAlt: E("Hibiscus powder, milled to a consistent deep red"),
    category: E("Formulation"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Hibiscus powder for beverages: acidity, colour and how to formulate"),
    metaTitle: E("Hibiscus Powder for Beverages: Acidity & Colour Guide"),
    metaDescription: E("Formulating with hibiscus powder? How its tartness and ruby colour behave in teas, RTD drinks and syrups, and what to specify when you buy it in bulk."),
    dek: E("Hibiscus gives a drink a deep red colour and a bright tartness. Both depend on the recipe around them, which is why it pays to formulate with the acidity in mind."),
    lede: E("Hibiscus powder is milled from the dried calyx of Hibiscus sabdariffa and gives beverages a deep ruby colour and a bright, cranberry-like tartness, with no caffeine. To formulate with it, balance the tartness with sweetness or fruit, measure the pH of your recipe because it changes the shade of red, and test the colour and any separation over your shelf life before you scale."),
    sections: [
      {
        heading: E("What hibiscus powder is"),
        body: [
          E("Hibiscus powder is made from the calyx, the deep red outer part of the flower, of Hibiscus sabdariffa. The calyces are grown in the sun, dried and milled to a fine powder. The plant is also known as roselle, and the botanical name matters on a specification because several other plants share the name hibiscus."),
          E("The flavour is tart and fruity, often compared to cranberry, and the colour is a deep red. Our hibiscus is caffeine-free, which makes it an easy addition to drinks aimed at any time of day."),
        ],
      },
      {
        heading: E("Acidity: the thing to design around"),
        body: [
          E("Tartness is the signature of hibiscus and the first formulation decision. Left alone it can be sharp, so most recipes balance it with sweetness, with fruit such as apple, pear, berry or citrus, or with warm spices and ginger."),
          E("Acidity also affects how a drink behaves. In milk-based or plant-based drinks, an acidic ingredient can cause separation, so test hibiscus with the milk you intend to use rather than assuming it will blend like a neutral powder. In clear drinks, a powder made from the whole calyx will leave some fine particles, so decide early whether you want a cloudy or a filtered drink."),
        ],
      },
      {
        heading: E("Colour: a natural red that follows the pH"),
        body: [
          E("The red of hibiscus is a natural pigment, which is why it is used as a natural red colour in drinks and foods. Pigments of this kind respond to pH: a more acidic recipe tends to look brighter red, while a less acidic one drifts towards purple or a duller tone."),
          E("Light and heat also change the shade over time. Measure the pH of your recipe, keep a retained sample of each approved batch and look at it again after the shelf life you plan to sell, in the pack your customer will see."),
        ],
      },
      {
        heading: E("Where hibiscus powder works"),
        body: [
          E("The range of uses is wide. Teas and infusions, including iced and cold-brewed drinks, are the classic home. RTD and functional drinks use it for both flavour and colour. Syrups and cordials give a concentrated base for bars and cafes. In bakery and confectionery it works in fillings, glazes and decorations, and in yoghurt and desserts it adds tartness and a red tone."),
          E("Because the same powder serves colour and flavour, it fits recipes where a fruity tartness is wanted alongside a natural red. Where only colour is needed, the tartness is part of the trade-off, so test the dose."),
        ],
      },
      {
        heading: E("What to specify and ask your supplier"),
        body: [
          E("Write down the botanical name, Hibiscus sabdariffa calyx, the form and fineness of the powder, the origin and a colour reference approved on a sample lot that later lots are compared against. Ask which documents ship with each batch and approve a sample in your own recipe, with your pH and your process, before ordering volume."),
          E("We manage supply at origin, sourcing sun-grown calyces principally from Egypt, with an East-China lane for volume. Every batch is milled to a consistent powder, screened and documented before it ships, with a certificate of analysis and a Verification Record. Packaging runs from 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers. The specification and application notes are on our hibiscus product page."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Hibiscus sabdariffa calyx") },
      { label: E("Form"), value: E("Deep red powder") },
      { label: E("Origin"), value: E("Egypt and East China") },
      { label: E("Caffeine"), value: E("Caffeine-free") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What is hibiscus powder?"),
        a: E("Hibiscus powder is the dried calyx of Hibiscus sabdariffa, milled to a fine powder. It gives drinks and foods a deep red colour and a tart, cranberry-like flavour."),
      },
      {
        q: E("Does hibiscus powder contain caffeine?"),
        a: E("No. Hibiscus is caffeine-free, so it suits drinks for any time of day."),
      },
      {
        q: E("Why does the colour of hibiscus change in my drink?"),
        a: E("The red pigment responds to pH. A more acidic recipe tends to look brighter red, a less acidic one can drift towards purple or a duller tone. Light and heat also change the shade over time, so measure pH and test over the shelf life."),
      },
      {
        q: E("Can I use hibiscus powder in milk-based drinks?"),
        a: E("It can be done, but the acidity can cause separation, so test it with the exact milk or plant-based drink you plan to use before you scale."),
      },
      {
        q: E("Where does your hibiscus come from?"),
        a: E("We source sun-grown calyces principally from Egypt, with an East-China lane for volume. Every batch is screened and documented before it ships."),
      },
    ],
    relatedProducts: ["hibiscus"],
  },
  {
    slug: "lions-mane-powder-fruiting-body-vs-mycelium-what-to-specify",
    date: "2026-12-07",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/lionsmane.jpg",
    heroAlt: E("Lion's mane mushroom powder, fruiting body, off-white to tan"),
    category: E("Buyer's guide"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Lion's mane powder for brands: fruiting body vs mycelium and what to specify"),
    metaTitle: E("Lion's Mane Powder: Fruiting Body vs Mycelium Guide"),
    metaDescription: E("Buying lion's mane powder? Fruiting body vs mycelium, powder vs extract, which tests to ask for, and what to specify for capsules, coffee and gummies."),
    dek: E("Two bags labelled lion's mane powder can hold very different material. This is how to tell them apart on paper before you formulate."),
    lede: E("Lion's mane powder is the dried, milled mushroom Hericium erinaceus, and the first thing to specify is which part of it the powder is made from. A fruiting-body powder is milled from the mushroom itself, while a mycelium-on-grain product is grown on a grain substrate. Ask for the part used, the botanical name, the form, the tests run on each batch and the documents that ship with it, and approve a sample in your own format before you order volume."),
    sections: [
      {
        heading: E("What lion's mane powder is"),
        body: [
          E("Lion's mane is a mushroom, Hericium erinaceus, with a shaggy white appearance. For ingredient use it is dried and milled into a powder that ranges from off-white to tan. Brands ask for it by name, and the search volume reflects it: in US data, \"lion's mane mushroom powder\" draws roughly 5,400 searches a month and \"lion's mane powder\" roughly 4,400 (Google Ads keyword data, United States)."),
          E("The powder is used in capsules and tablets, powders and stick packs, functional coffee and lattes, gummies and functional foods. Because the same name covers different materials, the specification matters more than the label."),
        ],
      },
      {
        heading: E("Fruiting body or mycelium: the key sourcing question"),
        body: [
          E("The fruiting body is the visible mushroom. The mycelium is the root-like network it grows from. Some products are made from the harvested fruiting body, and others are made from mycelium grown on a grain substrate (\"mycelium on grain\"), where some of the grain remains in the material. The two are different ingredients with a different composition, even when both are sold as lion's mane powder."),
          E("We supply fruiting-body powder, not mycelium-on-grain, so a formulator starts from a clean, documented material. Whichever you choose, write the part used into the specification and ask the supplier to confirm it in writing, because a product name alone does not tell you."),
        ],
      },
      {
        heading: E("Powder or extract"),
        body: [
          E("A plain powder is the milled mushroom. An extract is processed to concentrate part of the material and is described by an extract ratio. The right form depends on the format: powders suit functional foods, blends and many drink uses, while concentrated extracts are chosen for capsules and tablets where space is limited."),
          E("We supply powder, and extract ratios are available on request. Tell us the application, and we recommend the form that fits it."),
        ],
      },
      {
        heading: E("What to specify and test"),
        body: [
          E("Write down the botanical name (Hericium erinaceus), the part used (fruiting body), the form and particle size, the grade (organic or conventional) and the origin. Then agree which tests are run on every batch. Buyers typically look at contaminants and microbiology, and at marker compounds measured by a named method, so ask what is tested and how, not only that a test exists."),
          E("Ask for the certificate of analysis for each batch. Our lion's mane is sourced in China, in organic and conventional grades, and every batch is screened and documented before it ships, with a certificate of analysis and a Verification Record. Approve a sample in your own format first."),
        ],
      },
      {
        heading: E("Formulating and claims"),
        body: [
          E("Test the powder in your own format. In coffee and lattes, check how it disperses and how the taste sits; in capsules and stick packs, check flow and fill weight; in gummies and foods, check how it behaves through your process. Keep opened powder airtight, cool and dry."),
          E("What you may say about a mushroom ingredient on a label or in marketing depends on the market, and we do not make health claims for our ingredients. Check the rules in each country you sell in with your regulatory contact, and ask us for the documentation that supports that work. The specification and application notes are on our lion's mane product page."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Source"), value: E("Fruiting body (Hericium erinaceus)") },
      { label: E("Appearance"), value: E("Off-white to tan powder") },
      { label: E("Origin"), value: E("China") },
      { label: E("Grades"), value: E("Organic and conventional") },
      { label: E("Extract"), value: E("Powder, or extract ratios on request") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What is the difference between lion's mane fruiting body and mycelium?"),
        a: E("The fruiting body is the visible mushroom, and the mycelium is the root-like network it grows from. Mycelium-on-grain products are grown on a grain substrate, so some grain remains in the material. They are different ingredients, so state the part used in your specification."),
      },
      {
        q: E("Do you supply fruiting-body lion's mane or mycelium on grain?"),
        a: E("We supply fruiting-body lion's mane powder, not mycelium-on-grain. Every batch is screened and documented before it ships."),
      },
      {
        q: E("What is the difference between lion's mane powder and extract?"),
        a: E("A powder is the dried, milled mushroom. An extract is processed to concentrate part of the material and is described by a ratio. We supply powder and offer extract ratios on request."),
      },
      {
        q: E("What should be on a lion's mane powder specification?"),
        a: E("The botanical name (Hericium erinaceus), the part used, the form and particle size, the grade, the origin, the tests run on each batch and the documents that ship with it."),
      },
      {
        q: E("Can I order a sample before buying in bulk?"),
        a: E("Yes. We send samples first so you can approve the powder in your own capsule, drink, gummy or food format before you commit to volume."),
      },
    ],
    relatedProducts: ["lions-mane"],
  },
  {
    slug: "jasmine-oolong-earl-grey-tea-powder-for-manufacturers",
    date: "2026-12-10",
    author: "Wanjin",
    readingMins: 6,
    hero: "/products/jasmine-tea-powder.webp",
    heroAlt: E("Jasmine green tea powder, finely milled"),
    category: E("Buyer's guide"),
    authorRole: E("Supply chain & sourcing"),
    title: E("Jasmine, oolong and earl grey tea powder for manufacturers: what to specify"),
    metaTitle: E("Jasmine, Oolong & Earl Grey Tea Powder for Manufacturers"),
    metaDescription: E("Buying tea powder for lattes, RTD drinks, bakery or ice cream? How jasmine, oolong and earl grey powders differ and what to specify before you order in bulk."),
    dek: E("Three finely milled teas, three different jobs. Here is how jasmine, oolong and earl grey powder behave in a recipe and what a manufacturer should write into the specification."),
    lede: E("Tea powder is whole tea milled to a fine powder that dissolves or disperses straight into a recipe, so you can make lattes, RTD drinks, bakery and ice cream without brewing. Jasmine powder brings a floral, smooth green tea, oolong a toasty, complex semi-oxidised tea, and earl grey a bold black tea with citrus-bright bergamot. To buy any of them well, specify the type, fineness, grade and documents per batch, and approve a sample in your own recipe before you order volume."),
    sections: [
      {
        heading: E("What tea powder is, and why manufacturers use it"),
        body: [
          E("Tea powder is made by milling tea leaf to a fine powder. Because the whole leaf goes into the cup or the recipe, the flavour and colour are stronger and more direct than an infusion, and there is no brewing step. That makes it practical for production: it can be dosed by weight, blended with sugar or milk powder, and added to doughs, batters, creams and frozen desserts."),
          E("The three teas in this guide come from different parts of the tea family, so they do different jobs. The right choice depends on the flavour you want, the base it goes into and how the finished product is sold."),
        ],
      },
      {
        heading: E("Jasmine tea powder: floral and smooth"),
        body: [
          E("Jasmine tea powder is green tea layered with real jasmine blossom and then finely milled. The result is a floral aroma with a smooth, clean finish and a green powder. It suits lattes and tea bars, RTD and bottled drinks, bakery and pastry, ice cream and desserts, and cocktails and mocktails."),
          E("Floral notes are delicate, so test the dose against sweetness and fat. Milk and cream soften them, while a clear drink shows them off. We source jasmine in East China and Fujian, China's classic jasmine region, in organic and conventional grades."),
        ],
      },
      {
        heading: E("Oolong tea powder: toasty and complex"),
        body: [
          E("Oolong is semi-oxidised tea, sitting between green and black. Milled from whole leaf, it gives an amber-brown powder with a toasty, floral complexity. It is a natural fit for specialty lattes, RTD drinks and dessert work, where its depth stands up to milk, caramel and roasted flavours."),
          E("Because oolong is already layered, it often needs less help from other ingredients than a simpler tea. Taste it on its own in your base first, then decide what to add. It comes from East China and Fujian and is available in organic and conventional grades."),
        ],
      },
      {
        heading: E("Earl grey tea powder: bold and citrus-bright"),
        body: [
          E("Earl grey is black tea infused with natural bergamot. As a fine dark powder it keeps the bold tea character and the bright citrus aroma, which carries well through lattes, bakery and beverage innovation. It pairs naturally with milk, honey, vanilla and lemon, and works in shortbread, sponge, cream fillings and ice cream."),
          E("Bergamot is aromatic and strong, so start with a lower dose and build up. Earl grey from us is sourced in East China and Fujian and is offered in a conventional grade."),
        ],
      },
      {
        heading: E("How to choose between them"),
        body: [
          E("Start from the customer. For a floral, light and fresh profile, choose jasmine. For a rounder, roasted and more grown-up profile, choose oolong. For a familiar, bold and aromatic profile that people already recognise, choose earl grey. Many ranges carry two of the three, so one supplier and one set of documents covers the range."),
          E("Then check the base. Milk-based drinks and fat-rich desserts soften tea character, so you may need a higher dose than in water-based drinks. Test each tea in your real base, at your real sweetness and in your real pack, rather than on a spec sheet."),
        ],
      },
      {
        heading: E("What to specify and ask your supplier"),
        body: [
          E("Write down the tea type and any flavouring (jasmine blossom, natural bergamot), the fineness of the powder, the grade you need (organic or conventional) and the origin. Agree a colour and flavour reference on an approved sample, so later lots can be compared against it. Ask which documents ship with each batch and what the minimum order is."),
          E("We manage supply at origin and work with growers in East China and Fujian. Every batch is screened and documented before it ships, with a certificate of analysis and a Verification Record. Packaging runs from 1 kg (2.2 lb) foil bags to 25 kg (55 lb) cartons and full containers, and private label is available. To see the powders in your own recipe, request a sample and tell us the application."),
        ],
      },
    ],
    keyFacts: [
      { label: E("Teas"), value: E("Jasmine, oolong, earl grey") },
      { label: E("Form"), value: E("Finely milled tea powder") },
      { label: E("Grades"), value: E("Jasmine and oolong: organic and conventional. Earl grey: conventional") },
      { label: E("Origin"), value: E("East China and Fujian") },
      { label: E("Packaging"), value: E("1 kg (2.2 lb) foil to 25 kg (55 lb) carton to full container") },
      { label: E("Per batch"), value: E("Certificate of analysis + Verification Record") },
    ],
    faqs: [
      {
        q: E("What is tea powder used for in manufacturing?"),
        a: E("Tea powder is used in lattes and tea bars, RTD and bottled drinks, bakery and pastry, ice cream and desserts, cocktails and mocktails, and private label products. It can be dosed by weight with no brewing step."),
      },
      {
        q: E("What is the difference between jasmine, oolong and earl grey powder?"),
        a: E("Jasmine is green tea scented with jasmine blossom, floral and smooth. Oolong is semi-oxidised tea, toasty and complex. Earl grey is black tea infused with natural bergamot, bold and citrus-bright."),
      },
      {
        q: E("Is the tea powder available in organic?"),
        a: E("Jasmine and oolong powder are available in organic and conventional grades. Earl grey is offered in a conventional grade."),
      },
      {
        q: E("Where does the tea powder come from?"),
        a: E("It is sourced in East China and Fujian, where we work with growers. Every batch is screened and documented before it ships."),
      },
      {
        q: E("How do I order a sample of tea powder?"),
        a: E("Request a sample through the form on this site and tell us the application and the base you plan to use, so we can match the right tea and grade to it."),
      },
    ],
    relatedProducts: ["jasmine-tea-powder", "oolong-tea-powder", "earl-grey-tea-powder"],
  },
  {
    slug: "ube-powder-vs-ube-extract-vs-ube-paste-which-format",
    date: "2026-12-14",
    author: "Wanjin",
    readingMins: 5,
    hero: "/products/ube.jpg",
    heroAlt: EZ("Ube purple yam powder, milled to a naturally violet colour", "Ube 紫山藥粉，研磨成天然紫色"),
    category: EZ("Ingredient guide", "原料指南"),
    authorRole: EZ("Supply chain & sourcing", "供應鏈與採購"),
    primaryKeyword: "ube powder vs ube extract",
    title: EZ(
      "Ube powder vs ube extract vs ube paste: which format for which job",
      "Ube 粉、ube 香精與 ube 抹醬：各適合什麼用途",
    ),
    metaTitle: EZ("Ube Powder vs Ube Extract vs Paste: Which Format?", "Ube 粉 vs 香精 vs 抹醬：該選哪種形態？"),
    metaDescription: EZ(
      "Ube extract is a flavouring, ube paste a cooked product, ube powder the milled yam. How the three differ and what to specify when you buy ube powder.",
      "Ube 香精是香料、ube 抹醬是熟製品、ube 粉則是研磨的山藥。三者有何不同，以及採購 ube 粉時該指定什麼。",
    ),
    dek: EZ(
      "People search for ube extract, ube paste and ube powder as if they were the same thing. For a manufacturer they are three different ingredients with three different jobs.",
      "大家搜尋 ube 香精、ube 抹醬和 ube 粉時，往往當作同一樣東西。但對製造商而言，這是三種不同的原料，各有各的用途。",
    ),
    lede: EZ(
      "Ube extract is typically a flavouring, ube paste (halaya) is a cooked, ready-to-use product, and ube powder is the purple yam (Dioscorea alata) dried and milled into a fine violet powder. If you want ube to be a real ingredient in your product, with its own colour, sweetness and a documented origin, powder is the format to look at. If you only need a flavour note, an extract or flavouring does a different job.",
      "Ube 香精通常是一種香料，ube 抹醬（halaya）是煮製好、可直接使用的產品，而 ube 粉則是紫山藥（Dioscorea alata）乾燥後研磨成的細緻紫色粉末。如果你希望 ube 成為產品中真正的原料，帶有自己的色澤、甜味與可追溯的產地，就應該看粉末這個形態。如果你只需要一點風味，香精或香料的作用則不同。",
    ),
    sections: [
      {
        heading: EZ("Three formats, three jobs", "三種形態，三種用途"),
        body: [
          EZ(
            "Ube extract is usually sold as a concentrated liquid used to add flavour. It is a flavouring, and the label tells you what is in it. Some ube extracts rely on added flavourings and colours to imitate the idea of ube, so the ingredient list matters more than the name.",
            "Ube 香精通常以濃縮液體的形式販售，用來增添風味。它屬於香料，成分標示會告訴你裡面有什麼。有些 ube 香精依靠添加的香料與色素來模仿 ube 的印象，所以成分表比名稱更重要。",
          ),
          EZ(
            "Ube paste, or halaya, is the yam cooked down into a sweet, moist jam. It is a finished component that goes straight into fillings and desserts, and it brings its own sugar and moisture with it.",
            "Ube 抹醬（halaya）是把山藥煮成甜而濕潤的果醬。它是現成的組件，可直接放進內餡與甜點，同時也帶有自己的糖分和水分。",
          ),
          EZ(
            "Ube powder is the mature purple yam dried and milled. It is a dry ingredient: the colour and the soft, vanilla-like sweetness come from the yam itself, not from an additive, and you dose it by weight.",
            "Ube 粉是成熟的紫山藥乾燥後研磨而成。它是一種乾性原料：色澤與柔和如香草般的甜味來自山藥本身，而不是添加物，並且可以按重量計量使用。",
          ),
        ],
      },
      {
        heading: EZ("What changes when you move from extract to powder", "從香精換成粉末，會有什麼改變"),
        body: [
          EZ(
            "The first change is that the ingredient now does more than flavour. A little ube powder can make a product look strongly purple while the taste stays mild, so judge flavour by tasting, not by colour. Powder also brings its own sweetness, so build the recipe around the powder first and add sweetener last.",
            "第一個改變是這個原料不再只負責風味。少量 ube 粉就能讓產品看起來紫得鮮明，但味道仍然溫和，所以要靠試吃而不是看顏色來判斷風味。粉末本身也帶有甜味，因此配方應先以粉末為基礎，最後再加甜味劑。",
          ),
          EZ(
            "The second change is the base. Natural colour can shift with acidity, and a dry powder needs to hydrate properly in the base you use, whether that is dairy, a plant milk, a batter or a filling. Test in the exact base, and check colour and flavour after heat, freezing or storage. Powder is not a one-to-one swap for an extract, so approve a sample in your own recipe before you scale.",
            "第二個改變是基底。天然色澤會隨酸度而變化，乾粉也需要在你使用的基底中充分水合，無論是乳製品、植物奶、麵糊還是內餡。請在實際使用的基底中測試，並檢查加熱、冷凍或儲存之後的色澤與風味。粉末並不能與香精一比一替換，所以量產前請先在自己的配方中核可樣品。",
          ),
        ],
      },
      {
        heading: EZ("What the label can say", "標示上能寫什麼"),
        body: [
          EZ(
            "\"Ube flavoured\" and \"made with ube\" are not the same claim. A product that tastes and looks like ube because it contains ube should name the ingredient, and the specification behind it should name the plant. If a supplier says only \"purple yam\" or \"purple potato\", ask which plant it is, because ube, taro and purple sweet potato are three different plants.",
            "「Ube 風味」與「含有 ube」並不是同一種宣稱。一個因為含有 ube 而吃起來、看起來像 ube 的產品，應該標明原料，其背後的規格書也應寫明是哪種植物。如果供應商只寫「紫山藥」或「紫色馬鈴薯」，請追問究竟是哪一種植物，因為 ube、芋頭和紫薯是三種不同的植物。",
          ),
        ],
      },
      {
        heading: EZ("When powder is the right choice", "什麼時候該選粉末"),
        body: [
          EZ(
            "Powder suits products where ube is a headline ingredient and the result has to be the same across batches, shifts and outlets: bakery and viennoiserie, ice cream and gelato, lattes and ready-to-drink beverages, fillings and confectionery, cheesecake and desserts, pancakes and waffles. A dry format weighs out the same every time and moves in cartons, which is easier to scale than a wet product.",
            "當 ube 是產品的主角，而且必須在不同批次、班次與分店之間維持一致時，粉末就很適合：烘焙與維也納酥點、冰淇淋與義式冰淇淋、拿鐵與即飲飲品、內餡與糖果、起司蛋糕與甜點、鬆餅與格子鬆餅。乾性原料每次秤重都一致，以紙箱運送，比濕性產品更容易放大規模。",
          ),
          EZ(
            "If your product only needs a flavour note, an extract may be the simpler tool. We supply ube as a powder milled from the yam, and we will tell you plainly if the format you describe is not one we supply.",
            "如果你的產品只需要一點風味，香精可能是更簡單的工具。我們供應的是由山藥研磨而成的 ube 粉，如果你描述的形態不是我們供應的，我們也會直接告訴你。",
          ),
        ],
      },
      {
        heading: EZ("What to specify when you ask for ube powder", "詢問 ube 粉時該指定什麼"),
        body: [
          EZ(
            "Ask for the botanical name (Dioscorea alata), the origin, and whether you need organic or conventional. Our ube comes from the Philippines and China, with organic from China and conventional from both. Then state the pack size, from 1 kg foil to 25 kg cartons and full containers, and ask for the certificate of analysis for the batch you receive.",
            "請指定學名（Dioscorea alata）、產地，以及你需要有機還是常規。我們的 ube 來自菲律賓與中國，有機來自中國，常規則兩地皆有。接著說明包裝規格，從 1 公斤鋁箔包到 25 公斤紙箱與整櫃，並索取所收批次的分析證明書。",
          ),
          EZ(
            "Every batch ships with a certificate of analysis and a Verification Record. The powder is on our ube product page, and the label behind it is Pure Ube Partners. Tell us the application and the base, and we will recommend the right material.",
            "每個批次都附有分析證明書與 Verification Record。粉末在我們的 ube 產品頁，其背後的品牌是 Pure Ube Partners。請告訴我們用途與基底，我們會建議合適的原料。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: EZ("Ube extract", "Ube 香精"), value: EZ("Typically a flavouring; check the ingredient list", "通常是香料；請查看成分表") },
      { label: EZ("Ube paste (halaya)", "Ube 抹醬（halaya）"), value: EZ("Cooked, sweet, moist, ready to use", "煮製、甜、濕潤，可直接使用") },
      { label: EZ("Ube powder", "Ube 粉"), value: EZ("Purple yam, Dioscorea alata, dried and milled", "紫山藥 Dioscorea alata，乾燥後研磨") },
      { label: EZ("Our ube origins", "我們的 ube 產地"), value: EZ("Philippines and China", "菲律賓與中國") },
      { label: EZ("Grades", "等級"), value: EZ("Organic and conventional", "有機與常規") },
      { label: EZ("Packaging", "包裝"), value: EZ("1 kg foil, 25 kg carton, full container", "1 公斤鋁箔包、25 公斤紙箱、整櫃") },
      { label: EZ("Per batch", "每個批次"), value: EZ("Certificate of analysis + Verification Record", "分析證明書 + Verification Record") },
    ],
    faqs: [
      {
        q: EZ("Is ube extract the same as ube powder?", "Ube 香精和 ube 粉一樣嗎？"),
        a: EZ(
          "No. Ube extract is typically a flavouring used to add taste, and some rely on added flavourings and colours. Ube powder is the purple yam (Dioscorea alata) dried and milled, so colour and flavour come from the yam itself.",
          "不一樣。Ube 香精通常是用來增添風味的香料，有些依靠添加的香料與色素。Ube 粉則是紫山藥（Dioscorea alata）乾燥後研磨而成，色澤與風味來自山藥本身。",
        ),
      },
      {
        q: EZ("Can ube powder replace ube extract in a recipe?", "Ube 粉可以取代配方中的 ube 香精嗎？"),
        a: EZ(
          "It can often meet the same goal, but not one to one. Powder adds colour, sweetness and body as well as flavour, so adjust the recipe and approve a sample in your own base before you scale.",
          "通常可以達到相同目標，但不能一比一替換。粉末除了風味，還會帶來色澤、甜味與口感，所以請調整配方，並在量產前於自己的基底中核可樣品。",
        ),
      },
      {
        q: EZ("What is ube paste, or halaya?", "什麼是 ube 抹醬（halaya）？"),
        a: EZ(
          "Ube halaya is the yam cooked down, typically with sugar and milk, into a sweet, moist jam. It is a finished component for fillings and desserts, whereas ube powder is a dry ingredient you dose by weight.",
          "Ube halaya 是把山藥煮軟，通常加入糖和牛奶，做成甜而濕潤的果醬。它是用於內餡與甜點的現成組件，而 ube 粉則是可以按重量計量的乾性原料。",
        ),
      },
      {
        q: EZ("Do you supply ube extract or ube paste?", "你們供應 ube 香精或 ube 抹醬嗎？"),
        a: EZ(
          "We supply ube as a powder milled from purple yam (Dioscorea alata), in organic and conventional grades. If your product needs a different format, tell us and we will say whether we can help.",
          "我們供應由紫山藥（Dioscorea alata）研磨而成的 ube 粉，有有機與常規等級。如果你的產品需要其他形態，請告訴我們，我們會說明能否協助。",
        ),
      },
      {
        q: EZ("What should I ask for when I buy ube powder?", "採購 ube 粉時該詢問什麼？"),
        a: EZ(
          "The botanical name (Dioscorea alata), the origin, organic or conventional, the pack size and the certificate of analysis for each batch. Then approve a sample in your own recipe before you scale.",
          "學名（Dioscorea alata）、產地、有機或常規、包裝規格，以及每個批次的分析證明書。然後在量產前於自己的配方中核可樣品。",
        ),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "sourcing-superfood-powders-hong-kong-local-ube-stock",
    date: "2026-12-21",
    author: "Fannie",
    readingMins: 5,
    hero: "/products/ube.jpg",
    heroAlt: EZ("Ube purple yam powder, held in stock in Hong Kong", "Ube 紫山藥粉，香港現貨"),
    category: EZ("Buyer's guide", "採購指南"),
    authorRole: EZ("Sourcing", "採購"),
    primaryKeyword: "superfood powder supplier hong kong",
    title: EZ(
      "Sourcing superfood powders in Hong Kong: local ube stock and the wider range",
      "香港超級食物粉採購：紫山藥粉本地現貨與更多選擇",
    ),
    metaTitle: EZ("Superfood Powders Hong Kong: Local Ube Stock & Range", "香港超級食物粉：紫山藥粉現貨與供應範圍"),
    metaDescription: EZ(
      "Ube powder is in stock in Tsuen Wan; hibiscus, lion's mane, taro and tea powders are available on request. What to specify when you source in Hong Kong.",
      "紫山藥粉 (Ube) 荃灣現貨；洛神花、猴頭菇、芋頭及茶粉可按要求供應。在香港採購超級食物粉時該指定什麼。",
    ),
    dek: EZ(
      "Buyers in Hong Kong ask two things: what is on the shelf locally, and what can still be sourced. The answer is ube in stock and the rest of the range on request.",
      "香港買家通常問兩件事：本地有什麼現貨，其他品項又能否採購。答案是紫山藥粉有現貨，其餘品項可按要求供應。",
    ),
    lede: EZ(
      "If you source superfood powders in Hong Kong, ube powder is held in stock at our office in Tsuen Wan, and the rest of the Superfoods Partners range, such as hibiscus, lion's mane, taro and tea powders, is sourced through us on request. Tell us your product, application and volume, and we come back with options, samples and documentation.",
      "如果你在香港採購超級食物粉，紫山藥粉 (Ube) 現貨存放於我們荃灣辦公室，而 Superfoods Partners 產品系列中的其餘品項，例如洛神花、猴頭菇、芋頭及茶粉，則可經我們按要求採購。告訴我們你的產品、應用與用量，我們會回覆選擇、樣品與文件。",
    ),
    sections: [
      {
        heading: EZ("What is in stock in Hong Kong, and what is on request", "香港現貨與按要求供應"),
        body: [
          EZ(
            "Ube powder is held in stock at our office at 491 Castle Peak Road, Tsuen Wan. It is purple yam powder (Dioscorea alata), milled to a naturally violet colour, and every batch is documented.",
            "紫山藥粉現貨存放於我們位於荃灣青山公路 491 號的辦公室。它是以紫山藥（Dioscorea alata）研磨而成的天然紫色粉末，每個批次皆有文件記錄。",
          ),
          EZ(
            "The wider range is sourced through Superfoods Partners and available on request. That includes hibiscus, lion's mane, taro and tea powders. These are not held in stock in Hong Kong, so ask for what you need early and we will tell you what is possible.",
            "更廣的產品系列經 Superfoods Partners 採購，可按要求供應，包括洛神花、猴頭菇、芋頭及茶粉。這些品項並非香港現貨，所以請及早提出需求，我們會告訴你可行的安排。",
          ),
          EZ(
            "Holding ube locally means a sample or a smaller first order can come from Hong Kong stock instead of a container shipment. That shortens lead times for bakeries, dessert shops and drinks brands that are testing a new product, and it lets you compare the powder in your own recipe before you commit to a larger volume.",
            "在本地存放紫山藥粉，意味著樣品或較小的首次訂單可以從香港現貨供應，而不必等整櫃運來。這縮短了正在測試新產品的烘焙店、甜品店與飲品品牌的交貨時間，也讓你在決定更大用量之前，先在自己的配方中比較粉末的表現。",
          ),
        ],
      },
      {
        heading: EZ("Who orders superfood powders in Hong Kong", "誰在香港採購超級食物粉"),
        body: [
          EZ(
            "Four groups come to us most often. Bakeries use ube in bakery and viennoiserie, cheesecake and desserts, and pancakes and waffles. Dessert shops use it in ice cream and gelato, confectionery and fillings. Bubble tea and drinks brands use it in lattes and ready-to-drink beverages, including ube milk tea. F&B manufacturers order ube in volume for their own products and want documentation for their QA team.",
            "最常來找我們的有四類客戶。烘焙店把紫山藥粉用於麵包與維也納酥點、芝士蛋糕與甜品、班戟與窩夫。甜品店用於雪糕與意式雪糕、糖果與內餡。珍珠奶茶及飲品品牌用於拿鐵與即飲飲品，包括紫山藥奶茶。食品及飲品製造商則大量訂購，供自家產品使用，並需要文件供品保團隊查核。",
          ),
        ],
      },
      {
        heading: EZ("What to tell us when you ask for a quote", "詢價時該告訴我們什麼"),
        body: [
          EZ(
            "Give us three things: the product you are making, the application and the volume you expect. With those we can recommend the right material and the right pack size. For ube, say whether you need organic or conventional. Our ube comes from the Philippines and China, with organic from China and conventional from both.",
            "請告訴我們三件事：你要製作的產品、應用方式，以及預期用量。有了這些，我們就能建議合適的原料與包裝規格。如果是紫山藥粉，請說明需要有機還是常規。我們的紫山藥粉來自菲律賓與中國，有機來自中國，常規則兩地皆有。",
          ),
          EZ(
            "Pack sizes run from 1 kg foil to 25 kg cartons and full containers. We supply from sample quantities up to full containers, so a first order does not have to be large.",
            "包裝規格由 1 公斤鋁箔包到 25 公斤紙箱，以至整櫃。我們供應的貨量由樣品數量至整櫃，所以首次訂單不必很大。",
          ),
        ],
      },
      {
        heading: EZ("Samples and documentation", "樣品與文件"),
        body: [
          EZ(
            "Approve a sample in your own recipe before you scale: check colour, flavour and how the powder behaves in your base. Every batch is screened and documented before it ships, and each shipment comes with a certificate of analysis (COA) and a Verification Record. The same standard applies to the ube powder we hold in Hong Kong.",
            "量產前請先在自己的配方中核可樣品：檢查色澤、風味，以及粉末在你的基底中的表現。每個批次出貨前都經過篩檢並記錄，每次出貨均附分析證明書 (COA) 與 Verification Record。我們存放於香港的紫山藥粉同樣依此標準。",
          ),
        ],
      },
      {
        heading: EZ("Start with ube, then add the rest of the range", "先從紫山藥粉開始，再加入其他品項"),
        body: [
          EZ(
            "Many Hong Kong buyers start with ube because it is the one in stock locally, and then add other powders as the product line grows. Our guides cover what ube powder is, how it differs from taro, and how to buy it wholesale. The Hong Kong sales team can talk through your product and volume.",
            "許多香港買家先從紫山藥粉開始，因為它是本地現貨，之後隨著產品線擴大再加入其他粉類。我們的指南涵蓋什麼是紫山藥粉、它與芋頭有何不同，以及如何批發採購。香港銷售團隊可以和你討論你的產品與用量。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: EZ("In stock in Hong Kong", "香港現貨"), value: EZ("Ube powder (Dioscorea alata)", "紫山藥粉 (Dioscorea alata)") },
      { label: EZ("Office and stock", "辦公室與貨倉"), value: EZ("491 Castle Peak Road, Tsuen Wan", "荃灣青山公路 491 號") },
      { label: EZ("On request", "按要求供應"), value: EZ("Hibiscus, lion's mane, taro and tea powders", "洛神花、猴頭菇、芋頭及茶粉") },
      { label: EZ("Ube origins", "紫山藥粉產地"), value: EZ("Philippines and China", "菲律賓與中國") },
      { label: EZ("Grades", "等級"), value: EZ("Organic and conventional", "有機與常規") },
      { label: EZ("Pack sizes", "包裝規格"), value: EZ("1 kg foil, 25 kg carton, full container", "1 公斤鋁箔包、25 公斤紙箱、整櫃") },
      { label: EZ("Per batch", "每個批次"), value: EZ("Certificate of analysis + Verification Record", "分析證明書 + Verification Record") },
    ],
    faqs: [
      {
        q: EZ("Do you hold ube powder in stock in Hong Kong?", "你們在香港有紫山藥粉現貨嗎？"),
        a: EZ(
          "Yes. Ube powder from Superfoods Partners is in stock at our office at 491 Castle Peak Road, Tsuen Wan. Contact the Hong Kong sales team for what is available.",
          "有。Superfoods Partners 的紫山藥粉現貨存放於我們位於荃灣青山公路 491 號的辦公室。現貨情況請聯絡香港銷售團隊。",
        ),
      },
      {
        q: EZ("Can I request samples in Hong Kong?", "在香港可以索取樣品嗎？"),
        a: EZ(
          "Yes. Send your product and application through the quote form or write to the Hong Kong sales team. We supply from sample quantities up to full containers.",
          "可以。請透過報價表格提交你的產品與應用，或直接聯絡香港銷售團隊。我們供應的貨量由樣品數量至整櫃。",
        ),
      },
      {
        q: EZ("Which other superfood powders can I get in Hong Kong?", "在香港還可以買到哪些超級食物粉？"),
        a: EZ(
          "On request, powders from our catalogue such as hibiscus, lion's mane, taro and tea powders. They are sourced through Superfoods Partners and are not held in stock in Hong Kong.",
          "可按要求供應我們產品目錄中的粉類，例如洛神花、猴頭菇、芋頭及茶粉。這些經 Superfoods Partners 採購，並非香港現貨。",
        ),
      },
      {
        q: EZ("What documents come with each batch?", "每個批次附有哪些文件？"),
        a: EZ(
          "Every batch is screened and documented before it ships, and each shipment comes with a certificate of analysis and a Verification Record.",
          "每個批次出貨前都經過篩檢並記錄，每次出貨均附分析證明書與 Verification Record。",
        ),
      },
      {
        q: EZ("What should I tell you when I ask for a quote?", "詢價時該告訴你們什麼？"),
        a: EZ(
          "Your product, the application and the volume you expect. For ube, also whether you need organic or conventional and the pack size. With that we can recommend the right material.",
          "你的產品、應用，以及預期用量。如果是紫山藥粉，也請說明需要有機還是常規，以及包裝規格。有了這些，我們就能建議合適的原料。",
        ),
      },
    ],
    relatedProducts: ["ube", "hibiscus", "lions-mane"],
  },
  {
    slug: "ube-milk-tea-and-ube-drinks-formulating-with-ube-powder",
    date: "2026-12-24",
    author: "Wanjin",
    readingMins: 5,
    hero: "/products/ube.jpg",
    heroAlt: EZ("Ube purple yam powder, milled to a naturally violet colour for drinks", "Ube 紫山藥粉，研磨成天然紫色，適用於飲品"),
    category: EZ("Application guide", "應用指南"),
    authorRole: EZ("Supply chain & sourcing", "供應鏈與採購"),
    primaryKeyword: "ube milk tea",
    title: EZ(
      "Ube milk tea and ube drinks: what to specify when you formulate with ube powder",
      "Ube 奶茶與 ube 飲品：用 ube 粉調配時該指定什麼",
    ),
    metaTitle: EZ("Ube Milk Tea & Ube Drinks: Formulating with Powder", "Ube 奶茶與飲品：用 ube 粉調配"),
    metaDescription: EZ(
      "How to make ube milk tea, ube lattes and ready-to-drink ube beverages with ube powder: dispersion, colour, sweetness and what to specify when you buy.",
      "如何用 ube 粉製作 ube 奶茶、拿鐵與即飲飲品：分散性、色澤、甜味，以及採購時該指定什麼。",
    ),
    dek: EZ(
      "Ube drink, ube milk tea and ube coffee are three of the biggest ube searches. For a drinks brand or a bubble tea chain, the question behind them is the same: how do you get a violet drink that tastes the same in every cup?",
      "Ube 飲品、ube 奶茶與 ube 咖啡是最熱門的 ube 搜尋之一。對飲品品牌或珍珠奶茶連鎖店而言，背後的問題都一樣：怎樣才能做出每杯味道一致的紫色飲品？",
    ),
    lede: EZ(
      "To make ube milk tea or any ube drink consistently, use ube powder milled from purple yam (Dioscorea alata) and dose it by weight. Disperse it into a little liquid first so it does not clump, build the sweetness around the powder, and test colour and flavour in your exact base, whether that is milk, a plant milk or a ready-to-drink formula, before you scale. The yam brings its own colour and a soft, vanilla-like sweetness, so the drink does not depend on added colour or flavouring.",
      "要穩定地做出 ube 奶茶或任何 ube 飲品，請使用由紫山藥（Dioscorea alata）研磨而成的 ube 粉，並按重量計量。先用少量液體把粉末分散開來以免結塊，圍繞粉末來建立甜度，並在量產前於你實際使用的基底（無論是牛奶、植物奶或即飲配方）中測試色澤與風味。山藥本身帶有色澤與柔和如香草般的甜味，因此飲品不需要依靠添加的色素或香料。",
    ),
    sections: [
      {
        heading: EZ("Why powder suits drinks", "為什麼粉末適合飲品"),
        body: [
          EZ(
            "A drink has to look and taste the same on a busy Saturday as it does on opening morning. A dry powder weighs out the same every time, stores in cartons and does not bring water or sugar of its own, which makes it easier to standardise across staff, shifts and outlets than a wet paste.",
            "一杯飲品在繁忙的週六與開店的早晨，外觀和味道都必須一樣。乾性粉末每次秤重都相同，以紙箱儲存，也不會帶入自己的水分或糖分，因此比濕性抹醬更容易在不同員工、班次與分店之間做到標準化。",
          ),
          EZ(
            "It also keeps the ingredient honest. Ube powder is the yam, dried and milled, so the colour and the taste come from the plant rather than from an additive. If you want to know how powder differs from extract and paste, read our guide on which ube format for which job.",
            "它也讓原料保持誠實。Ube 粉就是乾燥後研磨的山藥，色澤與味道來自植物本身，而不是添加物。如果你想了解粉末與香精、抹醬的差別，請閱讀我們的指南：該選哪種 ube 形態。",
          ),
        ],
      },
      {
        heading: EZ("Dispersion: getting the powder into the cup", "分散性：讓粉末融入杯中"),
        body: [
          EZ(
            "Dry powder dropped straight onto cold milk tends to float and clump. The reliable habit is to make a smooth slurry first: whisk or blend the powder into a small amount of liquid, then add it to the rest of the base. In a shaker, in a blender or on a machine, the principle is the same, so write it into your recipe card instead of leaving it to each barista.",
            "乾粉直接倒在冷牛奶上往往會浮在表面並結塊。可靠的做法是先調成滑順的漿：用打蛋器或攪拌機把粉末打進少量液體，再加入其餘基底。無論是用搖杯、攪拌機或機器，原則都一樣，請把它寫進配方卡，不要留給每位店員自行判斷。",
          ),
          EZ(
            "For a ready-to-drink product, dispersion and stability become the main question, because the drink has to stay uniform on the shelf. That is a formulation and process matter for your co-packer, so tell us the base and the process and we will help with the material side.",
            "對即飲產品而言，分散性與穩定性成為主要問題，因為飲品必須在貨架上保持均勻。這是配方與製程的課題，需與你的代工廠合作，請告訴我們基底與製程，我們會在原料方面提供協助。",
          ),
        ],
      },
      {
        heading: EZ("Colour and acidity", "色澤與酸度"),
        body: [
          EZ(
            "Natural colour moves with the base. A drink with acidity, such as one with fruit or a sour element, can shift the shade, and heat, light and time in storage can change it too. Check colour in the finished drink, after the process it will go through, and again after it has been stored, not only in the first cup you make.",
            "天然色澤會隨基底而變化。含酸度的飲品，例如加入水果或酸味成分，可能會改變色調，而加熱、光照與儲存時間也會影響色澤。請在成品飲品、經過製程之後，以及儲存之後再次檢查色澤，而不只是看第一杯。",
          ),
          EZ(
            "A little ube powder can make a drink look strongly violet while the taste stays mild, so judge flavour by tasting, not by colour. If the colour is the point, say so when you ask for a sample and tell us how the drink is made.",
            "少量 ube 粉就能讓飲品看起來紫得鮮明，但味道仍然溫和，所以要靠試飲而不是看顏色來判斷風味。如果色澤是重點，請在索取樣品時說明，並告訴我們飲品的製作方式。",
          ),
        ],
      },
      {
        heading: EZ("Sweetness, tea and coffee", "甜味、茶與咖啡"),
        body: [
          EZ(
            "Ube powder carries a soft sweetness of its own, so build the recipe around the powder first and add sweetener last. Ube also pairs with milk tea, with coffee and with coconut or oat milk, but each base changes how much of the ube you taste, so adjust the dose by tasting rather than copying a recipe across bases.",
            "Ube 粉本身帶有柔和的甜味，因此配方應先以粉末為基礎，最後再加甜味劑。Ube 也能搭配奶茶、咖啡以及椰奶或燕麥奶，但不同基底會改變你嘗到的 ube 程度，所以請靠試飲調整用量，而不是把同一份配方套用到所有基底。",
          ),
          EZ(
            "For café and bubble tea menus, start from one standard serve, write the weight into the recipe, and keep the ratio the same across outlets. Our guide to ube lattes for café menus goes deeper on that side.",
            "對咖啡店與珍珠奶茶店的菜單，請先設定一種標準份量，把重量寫進配方，並讓各分店保持相同的比例。我們的 咖啡店菜單 ube 拿鐵指南 對這一面有更深入的說明。",
          ),
        ],
      },
      {
        heading: EZ("What to specify when you ask for ube powder", "詢問 ube 粉時該指定什麼"),
        body: [
          EZ(
            "Ask for the botanical name (Dioscorea alata), the origin, and whether you need organic or conventional. Our ube comes from the Philippines and China, with organic from China and conventional from both. State the pack size, from 1 kg foil to 25 kg cartons and full containers, and ask for the certificate of analysis for the batch you receive.",
            "請指定學名（Dioscorea alata）、產地，以及你需要有機還是常規。我們的 ube 來自菲律賓與中國，有機來自中國，常規則兩地皆有。請說明包裝規格，從 1 公斤鋁箔包到 25 公斤紙箱與整櫃，並索取所收批次的分析證明書。",
          ),
          EZ(
            "Every batch ships with a certificate of analysis and a Verification Record. Tell us the drink, the base and the process, request a sample and approve it in your own recipe before you scale. The powder is on our ube product page.",
            "每個批次都附有分析證明書與 Verification Record。請告訴我們飲品、基底與製程，索取樣品，並在量產前於自己的配方中核可。粉末在我們的 ube 產品頁。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: EZ("Botanical name", "學名"), value: EZ("Dioscorea alata (purple yam)", "Dioscorea alata（紫山藥）") },
      { label: EZ("Format", "形態"), value: EZ("Dry powder, dosed by weight", "乾性粉末，按重量計量") },
      { label: EZ("Our ube origins", "我們的 ube 產地"), value: EZ("Philippines and China", "菲律賓與中國") },
      { label: EZ("Grades", "等級"), value: EZ("Organic and conventional", "有機與常規") },
      { label: EZ("Packaging", "包裝"), value: EZ("1 kg foil, 25 kg carton, full container", "1 公斤鋁箔包、25 公斤紙箱、整櫃") },
      { label: EZ("Per batch", "每個批次"), value: EZ("Certificate of analysis + Verification Record", "分析證明書 + Verification Record") },
    ],
    faqs: [
      {
        q: EZ("How do you make ube milk tea with ube powder?", "怎樣用 ube 粉做 ube 奶茶？"),
        a: EZ(
          "Whisk or blend the powder into a small amount of liquid first to make a smooth slurry, then add it to the milk tea base. Dose by weight, add sweetener last, and test colour and flavour in your own base before you scale.",
          "先把粉末用打蛋器或攪拌機打進少量液體，調成滑順的漿，再加入奶茶基底。按重量計量，最後再加甜味劑，並在量產前於自己的基底中測試色澤與風味。",
        ),
      },
      {
        q: EZ("Why does ube powder clump in cold milk?", "為什麼 ube 粉在冷牛奶中會結塊？"),
        a: EZ(
          "Dry powder dropped straight on cold liquid tends to float and clump. Make a slurry in a little liquid first, then add it to the rest of the drink.",
          "乾粉直接倒在冷液體上往往會浮起並結塊。請先在少量液體中調成漿，再加入其餘飲品。",
        ),
      },
      {
        q: EZ("Does the colour of an ube drink change?", "Ube 飲品的色澤會改變嗎？"),
        a: EZ(
          "It can. Natural colour moves with the base, acidity, heat, light and storage time, so check the colour in the finished drink and again after storage, not only in the first cup.",
          "可能會。天然色澤會隨基底、酸度、加熱、光照與儲存時間而變，因此請在成品飲品以及儲存之後再次檢查色澤，而不只是看第一杯。",
        ),
      },
      {
        q: EZ("Can I use ube powder in a ready-to-drink product?", "我可以把 ube 粉用於即飲產品嗎？"),
        a: EZ(
          "Yes, but dispersion and stability then become the main questions, because the drink has to stay uniform on the shelf. That is a formulation and process matter to work through with your co-packer; tell us the base and the process and we will help with the material side.",
          "可以，但分散性與穩定性會成為主要問題，因為飲品必須在貨架上保持均勻。這是需要與代工廠一起處理的配方與製程課題；請告訴我們基底與製程，我們會在原料方面協助。",
        ),
      },
      {
        q: EZ("What should I ask for when I buy ube powder for drinks?", "採購飲品用的 ube 粉時該詢問什麼？"),
        a: EZ(
          "The botanical name (Dioscorea alata), the origin, organic or conventional, the pack size and the certificate of analysis for each batch. Then approve a sample in your own drink before you scale.",
          "學名（Dioscorea alata）、產地、有機或常規、包裝規格，以及每個批次的分析證明書。然後在量產前於自己的飲品中核可樣品。",
        ),
      },
    ],
    relatedProducts: ["ube"],
  },
  {
    slug: "hibiscus-powder-natural-red-colour-what-to-expect-and-how-to-specify",
    date: "2026-12-28",
    author: "Wanjin",
    readingMins: 5,
    hero: "/products/hibiscus.webp",
    heroAlt: EZ("Hibiscus powder, milled to a deep red colour", "洛神花粉，研磨成深紅色"),
    category: EZ("Ingredient guide", "原料指南"),
    authorRole: EZ("Supply chain & sourcing", "供應鏈與採購"),
    primaryKeyword: "natural red food coloring",
    title: EZ(
      "Hibiscus powder as a natural red colour: what to expect and how to specify",
      "以洛神花粉作為天然紅色色素：預期效果與規格指定",
    ),
    metaTitle: EZ("Hibiscus Powder as a Natural Red Colour: How to Specify", "洛神花粉作為天然紅色色素：如何指定規格"),
    metaDescription: EZ(
      "Hibiscus gives food and drink a natural red, but the shade follows pH, heat and light. Where it works, how to test it and what to specify when you buy.",
      "洛神花能為食品與飲品帶來天然紅色，但色調會隨 pH、加熱與光照而變。適用範圍、測試方法，以及採購時該指定什麼。",
    ),
    dek: EZ(
      "Natural red is one of the harder colours to get right. Hibiscus is a real option, as long as you design the recipe around how its colour behaves.",
      "天然紅色是最難掌握的色彩之一。洛神花是個真實可行的選擇，前提是配方要圍繞它的色彩特性來設計。",
    ),
    lede: EZ(
      "Hibiscus powder can give foods and drinks a natural red to pink colour, but the shade depends on the pH of the recipe, and heat, light and storage change it over time. It works best in acidic products such as drinks, cordials, yoghurt, ice cream and fruit fillings. Approve the colour in your own base, at your own pH, and keep a reference sample of the approved lot. Hibiscus also brings its own tartness, so you are choosing a colour and a flavour at the same time.",
      "洛神花粉能為食品與飲品帶來天然的紅色至粉紅色，但色調取決於配方的 pH 值，加熱、光照與儲存也會隨時間改變色澤。它最適合酸性產品，例如飲品、糖漿、優格、冰淇淋與果餡。請在自己的基底與 pH 下核可色澤，並保留已核可批次的參考樣品。洛神花也帶有自己的酸味，所以你同時選擇的是色澤與風味。",
    ),
    sections: [
      {
        heading: EZ("Where the red comes from", "紅色從何而來"),
        body: [
          EZ(
            "The colour comes from the calyx, the deep red outer part of the flower, of Hibiscus sabdariffa, also known as roselle. The red is a natural pigment of the anthocyanin family, the same family that colours berries and many purple vegetables. The calyces are sun-grown, dried and milled to a fine powder.",
            "色澤來自洛神花（Hibiscus sabdariffa，又稱玫瑰茄）的花萼，也就是花朵深紅色的外層。這種紅色是花青素家族的天然色素，與漿果和許多紫色蔬菜的色素屬於同一類。花萼經日曬生長、乾燥後研磨成細粉。",
          ),
          EZ(
            "That is useful to know, because anthocyanins behave differently from a synthetic dye. They react to the recipe around them, and a natural red that is stable in one product can look quite different in another.",
            "這一點很重要，因為花青素的表現與合成染料不同。它會對周圍的配方產生反應，在一種產品中穩定的天然紅色，在另一種產品中可能看起來截然不同。",
          ),
        ],
      },
      {
        heading: EZ("pH decides the shade", "pH 值決定色調"),
        body: [
          EZ(
            "The most important variable is acidity. A more acidic recipe tends to look brighter red or pink, while a less acidic one drifts towards purple or a duller, greyer tone. Measure the pH of your product rather than guessing, and test the powder in that exact recipe.",
            "最重要的變數是酸度。酸度較高的配方通常看起來更鮮紅或粉紅，酸度較低的則會偏向紫色或較暗淡、偏灰的色調。請實際量測產品的 pH 值，而不是憑猜測，並在該配方中測試粉末。",
          ),
          EZ(
            "Milk and other dairy raise the pH of a recipe, so a hibiscus yoghurt or milk drink often looks pink rather than red. That can be exactly the colour you want, but decide it on a sample, not on the colour of the powder.",
            "牛奶與其他乳製品會提高配方的 pH 值，因此洛神花優格或奶類飲品往往呈現粉紅色而不是紅色。這可能正是你想要的顏色，但請以樣品來決定，而不是看粉末本身的顏色。",
          ),
        ],
      },
      {
        heading: EZ("Heat, light and time", "加熱、光照與時間"),
        body: [
          EZ(
            "Processing and storage change the shade too. Pasteurisation, baking and long hot holds can darken or fade a natural colour, and light exposure over the shelf life can do the same, especially in a clear pack. A colour that looks right on the day you make the sample can look different after the shelf life you plan to sell.",
            "加工與儲存同樣會改變色調。殺菌、烘焙與長時間高溫保溫可能使天然色澤變深或褪色，貨架期間的光照也會如此，尤其是透明包裝。樣品製作當天看起來正確的顏色，在你預計的貨架期之後可能看起來不同。",
          ),
          EZ(
            "So test the finished product after the process it will go through, in the pack your customer will see, and look at it again at the end of the shelf life. Keep a retained sample of each approved lot to compare against.",
            "因此請在成品經過實際製程之後、以顧客會看到的包裝來測試，並在貨架期結束時再次檢查。請為每個已核可的批次保留樣品作比較。",
          ),
        ],
      },
      {
        heading: EZ("Where it fits, and where it does not", "適合與不適合的產品"),
        body: [
          EZ(
            "Hibiscus suits products that are already acidic or can carry some tartness: teas and iced infusions, RTD and functional drinks, syrups and cordials, yoghurt and desserts, ice cream and sorbet, fruit fillings and glazes, and confectionery. It is a weaker fit for neutral, low-acid bases and for long, hot bakes, where the colour is more likely to dull. In those cases, test a finish or a dusting added after baking.",
            "洛神花適合本身已偏酸或能承載些許酸味的產品：茶與冷泡飲品、即飲與機能飲品、糖漿與調味糖漿、優格與甜點、冰淇淋與雪葩、果餡與糖霜，以及糖果。對於中性、低酸的基底，以及長時間高溫烘焙，它的適配度較低，色澤較容易變暗。這些情況下，請測試在烘焙後才加入的表層或撒粉。",
          ),
          EZ(
            "Because the same powder carries colour and flavour, it fits recipes where a fruity tartness is welcome next to the red. Where only colour is wanted, the tartness is part of the trade-off, so test the dose.",
            "由於同一種粉末同時帶來色澤與風味，它適合那些在紅色之外也歡迎果香酸味的配方。如果只需要顏色，酸味就是取捨的一部分，所以請測試用量。",
          ),
        ],
      },
      {
        heading: EZ("What to specify and test when you buy", "採購時該指定與測試什麼"),
        body: [
          EZ(
            "Write down the botanical name, Hibiscus sabdariffa calyx, the form and fineness of the powder, the origin, and a colour reference approved on a sample lot that later lots are compared against. Then approve a sample in your own recipe, with your pH and your process, before ordering volume. How a colour ingredient has to be classified and declared on the label differs by market, so check that with your regulatory adviser.",
            "請寫明學名（Hibiscus sabdariffa 花萼）、粉末的形態與細度、產地，以及在樣品批次上核可的色澤參考，後續批次以此為比較基準。然後在下單大量之前，於自己的配方、pH 值與製程中核可樣品。色素原料在標示上該如何分類與聲明，各市場不同，請與你的法規顧問確認。",
          ),
          EZ(
            "We manage supply at origin, sourcing sun-grown calyces principally from Egypt, with an East-China lane for volume. Every batch ships with a certificate of analysis and a Verification Record. Packaging runs from 1 kg foil bags to 25 kg cartons and full containers. The specification is on our hibiscus product page.",
            "我們在產地管理供應，日曬洛神花萼主要來自埃及，並有華東產區供應大宗需求。每個批次都附有分析證明書與 Verification Record。包裝從 1 公斤鋁箔包到 25 公斤紙箱與整櫃。規格請見我們的洛神花產品頁。",
          ),
        ],
      },
    ],
    keyFacts: [
      { label: EZ("Source", "來源"), value: EZ("Hibiscus sabdariffa calyx (roselle)", "Hibiscus sabdariffa 花萼（玫瑰茄）") },
      { label: EZ("Colour", "色澤"), value: EZ("Natural red to pink, follows the pH", "天然紅至粉紅，隨 pH 變化") },
      { label: EZ("Best in", "最適合"), value: EZ("Acidic drinks, dairy, ice cream, fillings", "酸性飲品、乳製品、冰淇淋、果餡") },
      { label: EZ("Origin", "產地"), value: EZ("Egypt and East China", "埃及與華東") },
      { label: EZ("Packaging", "包裝"), value: EZ("1 kg foil, 25 kg carton, full container", "1 公斤鋁箔包、25 公斤紙箱、整櫃") },
      { label: EZ("Per batch", "每個批次"), value: EZ("Certificate of analysis + Verification Record", "分析證明書 + Verification Record") },
    ],
    faqs: [
      {
        q: EZ("Can hibiscus powder be used as a natural red food colouring?", "洛神花粉可以作為天然紅色食用色素嗎？"),
        a: EZ(
          "Yes, it gives a natural red to pink colour, mainly in acidic products. The shade depends on pH, heat, light and time, so test it in your own recipe and check how a colouring ingredient is classified and declared in your market.",
          "可以，它能帶來天然的紅色至粉紅色，主要用於酸性產品。色調取決於 pH 值、加熱、光照與時間，因此請在自己的配方中測試，並確認色素原料在你的市場如何分類與標示。",
        ),
      },
      {
        q: EZ("Why does the colour of hibiscus change between products?", "為什麼洛神花的色澤在不同產品中會不同？"),
        a: EZ(
          "The red is an anthocyanin pigment that responds to pH. More acidic recipes look brighter red or pink, less acidic ones drift towards purple or a duller tone, and dairy raises the pH.",
          "這種紅色是對 pH 敏感的花青素色素。酸度較高的配方看起來更鮮紅或粉紅，酸度較低的則偏向紫色或較暗淡的色調，而乳製品會提高 pH 值。",
        ),
      },
      {
        q: EZ("Does hibiscus colour survive baking and pasteurisation?", "洛神花的色澤能經得起烘焙與殺菌嗎？"),
        a: EZ(
          "Heat can darken or fade a natural colour, so test it after the exact process. For long, hot bakes, consider a finish or dusting added after baking.",
          "加熱可能使天然色澤變深或褪色，因此請在實際製程之後測試。對於長時間高溫烘焙，可考慮在烘焙後才加入表層或撒粉。",
        ),
      },
      {
        q: EZ("Does hibiscus powder add flavour as well as colour?", "洛神花粉除了色澤，也會帶來風味嗎？"),
        a: EZ(
          "Yes. Hibiscus is tart and fruity, often compared to cranberry. Where only colour is wanted, the tartness is part of the trade-off, so test the dose.",
          "會。洛神花帶有酸味與果香，常被比作蔓越莓。如果只需要顏色，酸味就是取捨的一部分，所以請測試用量。",
        ),
      },
      {
        q: EZ("How do I keep the colour consistent between batches?", "如何讓各批次的色澤保持一致？"),
        a: EZ(
          "Approve a colour reference on a sample lot, keep a retained sample of each approved lot, and compare every new delivery against it in your own recipe.",
          "在樣品批次上核可色澤參考，為每個已核可的批次保留樣品，並在自己的配方中將每批新貨與之比較。",
        ),
      },
    ],
    relatedProducts: ["hibiscus"],
  },
];

// Every post: the hand-written ones above + Blog Studio posts from content/insights/*.json (existing slugs win).
export const POSTS: InsightPost[] = [...STATIC_POSTS, ...jsonPosts().filter((p) => !STATIC_POSTS.some((x) => x.slug === p.slug))];
