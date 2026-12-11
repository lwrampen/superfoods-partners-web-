import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

/* eslint-disable @typescript-eslint/no-explicit-any */
const COUNTRIES: { name: string; polys: number[][][][] }[] = (feature(world as any, (world as any).objects.countries) as any).features.map((f: any) => ({
  name: f.properties.name as string,
  polys: f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [],
}));
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Silhouettes of the given countries (by English name), drawn to scale next to each other, as on the Pure Matcha
 * Partners product pages. Pure SVG, no map library; colour with `currentColor`.
 */
export function CountryShapes({ names, className = "" }: { names: string[]; className?: string }) {
  const picked = COUNTRIES.filter((c) => names.includes(c.name));
  if (!picked.length) return null;
  const pts = picked.flatMap((c) => c.polys.flatMap((poly) => poly[0]));
  const lats = pts.map((p) => p[1]);
  const lons = pts.map((p) => p[0]);
  const k = Math.cos((((Math.min(...lats) + Math.max(...lats)) / 2) * Math.PI) / 180);
  const X = (lon: number) => lon * k;
  const Y = (lat: number) => -lat;
  const x0 = X(Math.min(...lons));
  const x1 = X(Math.max(...lons));
  const y0 = Y(Math.max(...lats));
  const y1 = Y(Math.min(...lats));
  const pad = Math.max(x1 - x0, y1 - y0) * 0.04;
  const d = picked
    .flatMap((c) => c.polys.flatMap((poly) => poly.map((ring) => "M" + ring.map(([lon, lat]) => `${X(lon).toFixed(2)},${Y(lat).toFixed(2)}`).join("L") + "Z")))
    .join("");
  return (
    <svg viewBox={`${x0 - pad} ${y0 - pad} ${x1 - x0 + 2 * pad} ${y1 - y0 + 2 * pad}`} className={className} role="img" aria-hidden preserveAspectRatio="xMidYMid meet">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
