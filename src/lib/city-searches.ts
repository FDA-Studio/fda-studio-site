/**
 * Recherches Google des entreprises qui veulent un site web, par ville (suggestions Google relevées
 * le 15/12/2026 : création site internet / site web / site vitrine, agence web, agence digitale,
 * webdesigner, développeur web, développement web, référencement, refonte, maintenance, freelance).
 * Chaque recherche devient une carte qui dit ce que FDA Studio fait vraiment, avec un lien utile.
 * Pas de marketing digital, de publicité ni de gestion des réseaux sociaux : FDA Studio ne les fait pas.
 */

export type Search = { title: string; text: string; href?: string };

export type CitySearches = {
  heading: string;
  items: Search[];
  keywords: string[];
};

type City = { key: string; name: string; at: string };

const CITIES: Record<string, City> = {
  tours: { key: "tours", name: "Tours", at: "à Tours" },
  orleans: { key: "orleans", name: "Orléans", at: "à Orléans" },
  "le-mans": { key: "le-mans", name: "Le Mans", at: "au Mans" },
  blois: { key: "blois", name: "Blois", at: "à Blois" },
};

export const citySearches = (key: keyof typeof CITIES | string): CitySearches => {
  const c = CITIES[key];
  const n = c.name;
  return {
    heading: `Agence web ${c.at}\u00a0: création, refonte et référencement de sites.`,
    items: [
      { title: `Création de site internet ${c.at}`, text: `Un site web sur mesure, rapide sur téléphone et pensé pour Google, à partir de 490 €, avec un devis gratuit.`, href: `/creation-site-internet-${c.key}/` },
      { title: `Création de site vitrine ${c.at}`, text: "Présenter votre entreprise, vos services et vos réalisations, avec un formulaire de contact qui arrive directement dans votre boîte." },
      { title: `Site e-commerce ${c.at}`, text: "Vendre en ligne avec un catalogue, un paiement sécurisé et une gestion des commandes simple.", href: "/ressources/prix-site-e-commerce/" },
      { title: `Refonte de site web ${c.at}`, text: "Moderniser un site existant sans perdre son référencement : anciennes adresses redirigées, contenus repris.", href: c.key === "tours" ? "/refonte-site-internet-tours/" : `/creation-site-internet-${c.key}/` },
      { title: `Maintenance de site internet ${c.at}`, text: "Mises à jour, nouvelles pages, corrections et vérifications de sécurité après la mise en ligne.", href: "/securite-site-internet-tours/" },
      { title: `Référencement de site internet ${c.at}`, text: `Agence web et SEO : pages rapides, contenus ciblés sur ${n}, données structurées et fiche Google reliée au site. Sans promesse de position.`, href: "/referencement-naturel-tours/" },
      { title: `Webdesigner ${c.at}`, text: "Un design dessiné pour votre marque, maquettes validées avec vous avant la moindre ligne de code. Pas de thème acheté." },
      { title: `Développeur web ${c.at}`, text: "Sites et applications web développés sur mesure, avec un code moderne et léger, plutôt qu’un empilement d’extensions.", href: `/developpement-application-tours/` },
      { title: `Landing page ${c.at}`, text: "Une page unique centrée sur une offre, pour vos campagnes Google Ads ou un lancement, avec un formulaire qui convertit." },
      { title: `Création de logo ${c.at}`, text: "Logo, couleurs et charte graphique créés ou modernisés en même temps que le site, pour une image cohérente partout.", href: "/identite-visuelle-logo-tours/" },
      { title: `Agence digitale ${c.at}`, text: "Site internet, logo et identité visuelle, CRM, agents vocaux et chatbots IA : vos outils numériques chez un seul interlocuteur." },
      { title: `Freelance ou agence web ${c.at} ?`, text: "La simplicité d’un freelance, avec un seul interlocuteur, Antoine, et l’étendue d’une agence : design, développement, référencement et IA." },
    ],
    keywords: [
      `création site internet ${n}`,
      `création site web ${n}`,
      `création site vitrine ${n}`,
      `site internet ${n}`,
      `site web ${n}`,
      `site e-commerce ${n}`,
      `agence web ${n}`,
      `agence digitale ${n}`,
      `agence web SEO ${n}`,
      `référencement site internet ${n}`,
      `refonte site web ${n}`,
      `maintenance site internet ${n}`,
      `webdesigner ${n}`,
      `web designer ${n}`,
      `développeur web ${n}`,
      `développement web ${n}`,
      `entreprise développement web ${n}`,
      `freelance création site web ${n}`,
      `landing page ${n}`,
      `création logo ${n}`,
    ],
  };
};
