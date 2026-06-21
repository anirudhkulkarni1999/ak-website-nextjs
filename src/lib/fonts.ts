/**
 * FONT REGISTRY
 *
 * All site fonts live here. To use a font:
 *   1. Import the named export from this file in layout.tsx
 *   2. Add its `.variable` to the <html> className in layout.tsx
 *   3. Reference the CSS variable anywhere: style={{ fontFamily: "var(--font-playfair)" }}
 *      or via Tailwind: font-[family-name:var(--font-playfair)]
 *
 * CSS variable names:
 *   --font-inter          → body / UI text
 *   --font-playfair       → display / headings (current hero font)
 *   --font-fraunces       → accent / alternate display
 */

import { Inter, Playfair_Display, Fraunces } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  // Fraunces is a variable font — weight:"variable" unlocks the full range
  // and lets you use axes (SOFT, WONK, opsz) for fine-grained control
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});
