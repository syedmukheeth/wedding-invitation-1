/**
 * Theme contract. Every site's src/theme must export these names.
 * The engine imports only from "@/theme", so swapping a theme never touches engine code.
 *
 * Design 1, Royal Palace Night: sindoor-black, ivory, one antique-gold accent.
 * Type: Cormorant Garamond (display and body), Cinzel (numerals and dates), Tiro Devanagari Hindi.
 * Shapes: imagery uses the pointed arch; buttons and chips are pills; containers and inputs are 16px.
 */
export { Intro } from "./Intro";
export { SignatureScene } from "./SignatureScene";
export { ArchFrame, Divider, EventIcon, InfoIcon, Mandala } from "./ornaments";

import type { ThemeOverrides } from "@/engine/components/overrides";

/** Design 1 uses every engine section as is. */
export const overrides: ThemeOverrides = {};

export const theme = {
  name: "Royal Palace Night",
  /** Marigold and rose petal colours for the gate burst. */
  petalColors: ["#E8862A", "#F2A23A", "#F6C453", "#D9681E", "#A3192A"],
} as const;
