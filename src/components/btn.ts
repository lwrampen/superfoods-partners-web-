// Shared button styles, in the Pure Matcha Partners manner: square corners, small mono caps, one height,
// the arrow always in its own span so both buttons of a pair line up. Used on dark photo/colour backgrounds
// (`primary`, `ghost`) and on light backgrounds (`solid`).
const base =
  "mono group inline-flex h-12 w-full items-center justify-center gap-3 whitespace-nowrap px-6 sm:w-auto text-[12px] font-medium uppercase tracking-[0.16em] transition-colors";

export const BTN = {
  /** lime, for the main action on dark backgrounds */
  primary: `${base} bg-lime text-forest hover:bg-oat`,
  /** outline, for the second action on dark backgrounds */
  ghost: `${base} border border-oat/50 text-oat hover:border-oat hover:bg-oat/10`,
  /** dark, for the main action on light backgrounds */
  solid: `${base} bg-forest text-oat hover:bg-forest/85`,
  arrow: "transition-transform group-hover:translate-x-1",
};
