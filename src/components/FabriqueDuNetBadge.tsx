/**
 * Badge « Membre vérifié » de La Fabrique du Net, version statique.
 *
 * Même dessin et même lien que le badge officiel (badge.js), mais sans son script : il envoie des
 * compteurs de vues et de clics à lafabriquedunet.fr. Le site promet « aucun cookie, aucun traceur »
 * et sa règle de sécurité des scripts (CSP) n'autorise aucun script tiers : le badge reste donc un
 * simple lien. Profil : https://www.lafabriquedunet.fr/agences/agence/fda-studio
 */
const profileUrl = "https://www.lafabriquedunet.fr/agences/agence/fda-studio";

export function FabriqueDuNetBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener external"
      title="FDA Studio — Membre vérifié sur La Fabrique du Net"
      className={`block w-[230px] leading-none ${className}`}
    >
      <svg width="230" height="46" viewBox="0 0 280 56" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FDA Studio sur La Fabrique du Net : membre vérifié, agence certifiée (nouvel onglet)">
        <defs>
          <clipPath id="lfdn-clip">
            <rect width="280" height="56" rx="10" fill="white" />
          </clipPath>
        </defs>
        <g clipPath="url(#lfdn-clip)">
          <rect width="280" height="56" rx="10" fill="#141412" />
          <rect x="0.5" y="0.5" width="279" height="55" rx="9.5" stroke="white" strokeOpacity="0.08" />
          <text x="14" y="22" fill="white" fontFamily="'Inter', sans-serif" fontSize="15" fontWeight="700" letterSpacing="-0.3px">Membre vérifié</text>
          <circle cx="22" cy="42" r="6" fill="#FE8C74" />
          <text x="22" y="45" fill="white" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="700">F</text>
          <text x="34" y="45" fill="white" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="500" opacity="0.55">La Fabrique du Net</text>
          <text x="266" y="45" fill="#FE8C74" textAnchor="end" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="600" opacity="0.8">Agence certifiée</text>
        </g>
      </svg>
      <span className="sr-only">FDA Studio sur La Fabrique du Net</span>
    </a>
  );
}
