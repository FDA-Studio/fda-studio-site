import localFont from "next/font/local";

/**
 * Polices de marque auto-hébergées (aucun appel externe, conforme RGPD) — Inter (OFL), IBM Plex Mono (OFL).
 * Chargées par next/font : le HTML annonce les fichiers dès le départ (preload), au lieu que le
 * navigateur les découvre dans la feuille de style (PageSpeed « Arborescence du réseau » :
 * HTML → CSS → police, 1,1 s). Le jeu latin étendu d'Inter reste en @font-face dans globals.css.
 */
export const inter = localFont({
  src: [{ path: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});
