import localFont from "next/font/local";

/**
 * Polices de marque auto-hébergées (aucun appel externe, conforme RGPD) — Inter (OFL), IBM Plex Mono (OFL).
 * Chargées par next/font pour la police de repli aux mêmes métriques (aucun saut à l'arrivée d'Inter).
 * Pas de préchargement : essayé le 03/12/2026, les 80 Ko de polices disputaient la bande passante à la
 * feuille de style sur la 4G lente simulée de PageSpeed (premier affichage mobile 1,1 → 1,9 s). Le texte
 * s'affiche tout de suite dans la police de repli (display: swap). Le jeu latin étendu d'Inter reste en
 * @font-face dans globals.css.
 */
export const inter = localFont({
  src: [{ path: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  preload: false,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "monospace"],
});
