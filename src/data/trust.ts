// Trust signals — team + certifications.
//
// HOW TO POPULATE WITH REAL ASSETS
// - Team photos: drop headshots in /public/team (e.g. /public/team/leonard.jpg),
//   then set `photo` below and replace the placeholder name/role.
// - Certification / partner logos: drop official SVG/PNG files in /public/certs
//   (e.g. /public/certs/eu-organic.svg) and set `logo` below.
// Both components fall back gracefully (silhouette / text plate) until the
// real asset is present, so nothing looks broken in the meantime.

export type TeamMember = {
  name: string;
  role: string;
  photo?: string; // /team/<file> — omit for silhouette fallback
  location?: string;
};

export type Cert = {
  name: string;
  logo?: string; // /certs/<file> — omit for text-plate fallback
};

// Team — the site groups this roster by `location`, so add people for every
// operating location (Hong Kong / Amsterdam / Los Angeles) and they appear
// under the right heading automatically. To grow the team: add entries below
// with name, role, location and a photo in /public/team (silhouette fallback
// until a photo is set). Roles/locations are localised via the `roles` message
// namespace when a matching key exists, else shown verbatim.
export const TEAM: TeamMember[] = [
  { name: "Wanjin", role: "Supply chain & sourcing", photo: "/team/wanjin.webp", location: "Hong Kong" },
  { name: "Fannie", role: "Sourcing", photo: "/team/fannie.webp", location: "Hong Kong" },
  { name: "Candy", role: "Partnerships", photo: "/team/candy.webp", location: "Hong Kong" },
  { name: "Lucinda", role: "Quality control", photo: "/team/lucinda.webp", location: "Hong Kong" },
  { name: "Spencer", role: "Quality control", photo: "/team/spencer.webp", location: "Hong Kong" },
  { name: "Emily", role: "Sales", photo: "/team/emily.webp", location: "Hong Kong" },
  { name: "Brian", role: "Office manager, Hong Kong", photo: "/team/brian.webp", location: "Hong Kong" },
  { name: "Robbert-Jan", role: "Sales, consulting & strategy", photo: "/team/robbert-jan.webp", location: "Europe" },
  { name: "Leonard", role: "Digital strategy & operations", photo: "/team/leonard.webp", location: "Europe" },
  { name: "Max", role: "Sales & supply chain", photo: "/team/max.webp", location: "Europe" },
  { name: "Dina", role: "Office manager, Amsterdam", location: "Europe" },
  { name: "Jade", role: "Food scientist", photo: "/team/jade.webp", location: "Europe" },
  { name: "Bo Gyi", role: "Sales", photo: "/team/bo-gyi.webp", location: "Europe" },
  { name: "Gino", role: "Sales", photo: "/team/gino.webp", location: "Europe" },
  { name: "Judith", role: "Sales", photo: "/team/judith.webp", location: "Europe" },
  { name: "Oisin", role: "Sales", photo: "/team/oisin.webp", location: "United States" },
  // Portraits (Nov 2026): one set, cut out and placed on the same light studio backdrop with the same face size and
  // eye line (made with the PMP site's scripts/frame_team_portraits.py). Dina shows the silhouette until her photo
  // arrives. Europe is one group (Leonard, 10 Nov 2026); Iris, Marieke and Nancy have left. Jasmijn and Noor (Asa
  // Matcha) are on the PMP site only. Sales-team roles are placeholders ("Sales") pending real titles.
];

// Certifications — official marks supplied by SFP.
export const CERTIFICATIONS: Cert[] = [
  { name: "JAS Organic", logo: "/certs/jas.png" },
  { name: "EU Organic", logo: "/certs/eu-organic.webp" },
  { name: "USDA Organic", logo: "/certs/usda-organic.png" },
  { name: "Rainforest Alliance", logo: "/certs/rainforest-alliance.png" },
  { name: "HACCP", logo: "/certs/haccp.webp" },
  { name: "FSSC 22000", logo: "/certs/fssc-22000.webp" },
];

// Independent labs / bodies we work with (shown as a separate, lighter strip).
export const PARTNERS: Cert[] = [
  { name: "Eurofins", logo: "/certs/eurofins.png" },
  { name: "Mérieux NutriSciences", logo: "/certs/merieux.png" },
];

// Cert marks are referenced by name in several places (catalog products,
// verification page) with slightly different spellings. This maps any known
// spelling to its logo so every surface renders the same mark; unknown names
// (e.g. Kosher, for which we have no supplied asset) fall back to a text plate.
const CERT_LOGOS: Record<string, string> = {
  jas: "/certs/jas.png",
  "jas organic": "/certs/jas.png",
  "eu organic": "/certs/eu-organic.webp",
  "usda organic": "/certs/usda-organic.png",
  "rainforest alliance": "/certs/rainforest-alliance.png",
  haccp: "/certs/haccp.webp",
  "fssc 22000": "/certs/fssc-22000.webp",
};

export function toCert(name: string): Cert {
  const logo = CERT_LOGOS[name.trim().toLowerCase()];
  return logo ? { name, logo } : { name };
}

// Customer logos — permission-cleared client marks for the "trusted by" bar.
// Files live in /public/clients (drop a real logo to replace the placeholder;
// keep the same filename). The bar only renders entries that have a logo.
export type Client = { name: string; logo?: string; /** height classes for a wordmark that is much wider than the others */ logoClass?: string };
export const CLIENTS: Client[] = [
  { name: "de Bijenkorf", logo: "/clients/de-bijenkorf.png" },
  { name: "Picnic", logo: "/clients/picnic.png" },
  { name: "Bidfood", logo: "/clients/bidfood.webp" },
  { name: "asa matcha", logo: "/clients/asa-matcha.png", logoClass: "h-4 md:h-5" },
  { name: "noor", logo: "/clients/noor.png" },
];
