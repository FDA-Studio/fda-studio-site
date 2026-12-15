import type { Service } from "./services";

/**
 * Pages « agence de communication » d'Orléans, du Mans et de Blois (demande d'Antoine du
 * 04/12/2026 : une page par ville, Tours ayant déjà /agence-communication-tours/).
 * Ce que FDA Studio fait en communication : identité visuelle et logo, site internet, maquettes
 * prêtes à imprimer (pas d'impression), référencement local. Il ne gère pas les réseaux sociaux
 * de ses clients : chaque page le dit dans sa FAQ. Aucun client, chiffre ni fait local inventé.
 */

const COMM_STEPS: Service["steps"] = [
  { title: "Échange", text: "Nous faisons le point sur votre activité, vos clients et ce qui existe déjà : logo, site, documents." },
  { title: "Priorités", text: "Vous recevez une proposition claire : ce qu’il faut créer ou refaire en premier, et le devis correspondant." },
  { title: "Création", text: "L’identité, le site et les supports sont réalisés dans une même charte, avec vos retours à chaque étape." },
  { title: "Livraison", text: "Vous recevez tous les fichiers et les accès à votre nom, prêts pour le web et pour l’imprimeur." },
  { title: "Suivi", text: "Nous restons disponibles pour faire évoluer votre communication quand votre activité change." },
];

const COMM_INCLUDED = [
  "Un interlocuteur unique pour l’image, le site et les supports",
  "Des créations originales, sans modèle recyclé",
  "Des fichiers livrés dans les formats utiles : vectoriel et PDF pour l’impression, images pour le web",
  "Une charte graphique pour garder la même image partout",
  "Les droits d’utilisation précisés dans le devis",
];

const SOCIAL_FAQ = {
  q: "Gérez-vous nos réseaux sociaux ?",
  a: "Non. FDA Studio crée votre logo, votre identité visuelle, votre site et vos supports prêts à imprimer, mais ne publie pas et ne gère pas les comptes de réseaux sociaux de ses clients.",
};

const PRINT_FAQ = {
  q: "Imprimez-vous les cartes de visite, flyers et affiches ?",
  a: "Non. Nous concevons la maquette et livrons des fichiers prêts à imprimer, aux bons formats et avec les marges demandées. Vous les confiez à l’imprimeur de votre choix.",
};

const DEVIS_FAQ = {
  q: "Le premier rendez-vous et le devis sont-ils payants ?",
  a: "Non. Le premier échange et le devis détaillé sont gratuits. Antoine vient vous rencontrer chez vous ou échange avec vous par téléphone ou en visio, comme vous préférez.",
};

export const communicationPages: Service[] = [
  {
    slug: "agence-communication-orleans",
    name: "Agence de communication à Orléans",
    title: "Agence de communication à Orléans (45) — Logo, site, print | FDA Studio",
    description:
      "Agence de communication pour les entreprises d’Orléans et du Loiret : logo et identité visuelle, site internet, maquettes prêtes à imprimer, référencement local.",
    keywords: ["agence communication Orléans", "agence de communication Orléans", "communication entreprise Orléans", "graphiste Orléans", "identité visuelle Orléans", "communication Loiret", "agence communication print Orléans", "agence de communication Loiret", "création supports communication Orléans", "communication print Orléans"],
    h1: ["Agence de communication à Orléans", "une image claire, du logo au site"],
    headings: {
      offers: "Ce que fait notre agence de communication à Orléans.",
      forWhom: "Pour les entreprises d’Orléans et du 45.",
      steps: "Votre communication à Orléans, étape par étape.",
      included: "Ce que comprend chaque projet de communication.",
      local: "Agence de communication à Orléans, dans le Loiret (45).",
      faq: "Questions fréquentes sur l’agence de communication à Orléans.",
    },
    intro:
      "Vos clients d’Orléans vous découvrent sur Google, sur votre site, sur une carte de visite ou sur votre devanture. FDA Studio fait en sorte qu’ils voient partout la même entreprise : un logo qui vous ressemble, un site qui donne envie d’appeler, des documents soignés. Un seul interlocuteur, Antoine, du premier croquis à la mise en ligne.",
    serviceType: "Agence de communication",
    areaServed: ["Orléans", "Olivet", "Saint-Jean-de-Braye", "Fleury-les-Aubrais", "Saran", "Saint-Jean-de-la-Ruelle", "La Chapelle-Saint-Mesmin", "Loiret", "Centre-Val de Loire"],
    offers: [
      { title: "Logo et identité visuelle", text: "Logo, couleurs, typographies et charte graphique : la base de toute votre communication, livrée dans tous les formats." },
      { title: "Site internet", text: "Un site rapide sur téléphone, dans votre charte, construit pour être trouvé par les clients d’Orléans et du Loiret." },
      { title: "Supports prêts à imprimer", text: "Cartes de visite, plaquettes, flyers, affiches, signalétique : la maquette et les fichiers pour votre imprimeur." },
      { title: "Référencement local", text: "Fiche Google Business, pages et contenus pour apparaître quand on cherche votre métier à Orléans. Sans promesse de position." },
    ],
    steps: COMM_STEPS,
    forWhom: [
      { title: "Entreprises qui se créent", text: "Un nom à mettre en valeur, un logo, un site et des cartes de visite prêts en même temps, dans la même charte." },
      { title: "Entreprises dont l’image a vieilli", text: "Un logo modernisé et un site refait, sans perdre ce que vos clients reconnaissent déjà." },
      { title: "PME de la métropole", text: "Des supports cohérents pour l’équipe commerciale, les salons et le site, suivis par une seule personne." },
    ],
    included: COMM_INCLUDED,
    local:
      "Le studio est installé à Fondettes, près de Tours, à un peu plus d’une heure d’Orléans par l’autoroute. Il accompagne la communication des entreprises d’Orléans, d’Olivet, de Saint-Jean-de-Braye, de Saran, de Fleury-les-Aubrais et de tout le Loiret : Antoine vient chez vous, et les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      SOCIAL_FAQ,
      PRINT_FAQ,
      DEVIS_FAQ,
      { q: "Pouvez-vous reprendre un logo existant ?", a: "Oui. Selon ce que vous voulez garder, nous le modernisons en conservant ce que vos clients reconnaissent, ou nous en créons un nouveau. Dans les deux cas, vous recevez une charte pour l’utiliser partout de la même façon." },
      { q: "Le site et le logo peuvent-ils être faits en même temps ?", a: "Oui, et c’est souvent le plus simple : le site reprend directement les couleurs et le style du logo, et vous n’avez qu’un seul projet à suivre." },
    ],
    links: [
      { href: "/agence-web-orleans/", label: "Agence web et IA à Orléans" },
      { href: "/agence-ia-orleans/", label: "Agence IA à Orléans" },
      { href: "/identite-visuelle-logo-tours/", label: "Logo et identité visuelle" },
      { href: "/agence-communication-tours/", label: "Agence de communication à Tours" },
    ],
  },
  {
    slug: "agence-communication-le-mans",
    name: "Agence de communication au Mans",
    title: "Agence de communication au Mans (72) — Logo, site, print | FDA Studio",
    description:
      "Agence de communication pour les entreprises du Mans et de la Sarthe : identité visuelle, logo, site internet, supports prêts à imprimer et référencement local.",
    keywords: ["agence communication Le Mans", "agence de communication Le Mans", "communication entreprise Le Mans", "graphiste Le Mans", "identité visuelle Le Mans", "communication Sarthe", "agence de communication Sarthe", "agence de communication Le Mans 72", "agence communication print Le Mans", "création supports communication Le Mans"],
    h1: ["Agence de communication au Mans", "votre image, votre site et vos supports"],
    headings: {
      offers: "Ce que fait notre agence de communication au Mans.",
      forWhom: "Pour les entreprises du Mans et du 72.",
      steps: "Votre communication au Mans, étape par étape.",
      included: "Ce que comprend chaque projet de communication.",
      local: "Agence de communication au Mans, en Sarthe (72).",
      faq: "Questions fréquentes sur l’agence de communication au Mans.",
    },
    intro:
      "Au Mans comme ailleurs, on choisit souvent un artisan, un commerce ou un prestataire sur une première impression : la fiche Google, le site, le logo sur le camion ou la vitrine. FDA Studio construit cette première impression pour les entreprises du Mans et de la Sarthe, avec une image cohérente sur tous vos supports et un seul interlocuteur pour l’ensemble.",
    serviceType: "Agence de communication",
    areaServed: ["Le Mans", "Allonnes", "Coulaines", "Arnage", "Changé", "Sargé-lès-le-Mans", "Sarthe", "Pays de la Loire"],
    offers: [
      { title: "Identité visuelle", text: "Logo, couleurs et règles d’usage réunis dans une charte simple, que vous pouvez transmettre à n’importe quel imprimeur ou fournisseur." },
      { title: "Site internet", text: "Un site qui présente clairement vos services, se lit bien sur téléphone et vous rend visible dans les recherches au Mans." },
      { title: "Supports prêts à imprimer", text: "Cartes de visite, flyers, plaquettes, affiches : nous concevons la maquette et livrons des fichiers prêts pour votre imprimeur." },
      { title: "Référencement local", text: "Une fiche Google Business soignée et des pages pensées pour les recherches de vos clients en Sarthe. Sans promesse de position." },
    ],
    steps: COMM_STEPS,
    forWhom: [
      { title: "Artisans du bâtiment", text: "Un logo lisible sur le camion et les devis, et un site qui montre vos réalisations à ceux qui comparent." },
      { title: "Commerces et restaurants", text: "Une image reconnaissable, de l’enseigne aux cartes et au site, et une fiche Google à jour." },
      { title: "Entreprises de services", text: "Des documents commerciaux soignés et un site qui inspire confiance avant le premier appel." },
    ],
    included: COMM_INCLUDED,
    local:
      "Le studio est installé à Fondettes, près de Tours, et travaille avec les entreprises du Mans, d’Allonnes, de Coulaines, d’Arnage, de Changé, de Sargé-lès-le-Mans et de toute la Sarthe. Antoine vient vous rencontrer chez vous ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      SOCIAL_FAQ,
      PRINT_FAQ,
      DEVIS_FAQ,
      { q: "Que contient une charte graphique ?", a: "Votre logo et ses variantes, vos couleurs avec leurs codes pour l’écran et l’impression, vos typographies et quelques règles simples d’usage. Elle permet à n’importe quel prestataire de respecter votre image." },
      { q: "Le site et le logo peuvent-ils être faits en même temps ?", a: "Oui, et c’est souvent le plus simple : le site reprend les couleurs et le style du logo, et vous n’avez qu’un seul projet à suivre." },
    ],
    links: [
      { href: "/agence-web-le-mans/", label: "Agence web et IA au Mans" },
      { href: "/agence-ia-le-mans/", label: "Agence IA au Mans" },
      { href: "/identite-visuelle-logo-tours/", label: "Logo et identité visuelle" },
      { href: "/agence-communication-tours/", label: "Agence de communication à Tours" },
    ],
  },
  {
    slug: "agence-communication-blois",
    name: "Agence de communication à Blois",
    title: "Agence de communication à Blois (41) — Logo, site, print | FDA Studio",
    description:
      "Agence de communication pour les entreprises de Blois et du Loir-et-Cher : création de logo, identité visuelle, site internet, maquettes à imprimer, visibilité locale.",
    keywords: ["agence communication Blois", "agence de communication Blois", "communication entreprise Blois", "graphiste Blois", "identité visuelle Blois", "communication Loir-et-Cher", "agence communication print Blois", "agence de communication Loir-et-Cher", "création supports communication Blois"],
    h1: ["Agence de communication à Blois", "de la première image aux outils du quotidien"],
    headings: {
      offers: "Ce que fait notre agence de communication à Blois.",
      forWhom: "Pour les entreprises de Blois et du 41.",
      steps: "Votre communication à Blois, étape par étape.",
      included: "Ce que comprend chaque projet de communication.",
      local: "Agence de communication à Blois, dans le Loir-et-Cher (41).",
      faq: "Questions fréquentes sur l’agence de communication à Blois.",
    },
    intro:
      "Une entreprise de Blois n’a pas besoin de cinq prestataires pour être bien présentée. FDA Studio crée votre logo et votre identité visuelle, les décline sur votre site et vos documents, puis vous aide à être trouvé par les clients du Loir-et-Cher. Le même interlocuteur suit tout, du premier rendez-vous à la livraison des fichiers.",
    serviceType: "Agence de communication",
    areaServed: ["Blois", "Vineuil", "La Chaussée-Saint-Victor", "Saint-Gervais-la-Forêt", "Villebarou", "Mer", "Loir-et-Cher", "Centre-Val de Loire"],
    offers: [
      { title: "Création de logo", text: "Un logo original, pensé pour être lisible en petit comme en grand, avec ses déclinaisons couleur et noir et blanc." },
      { title: "Charte et supports", text: "Couleurs, typographies, papeterie, plaquettes et affiches : tout ce qu’il faut pour communiquer avec la même image." },
      { title: "Site internet", text: "Un site vitrine ou de réservation, rapide et à jour, construit pour les recherches locales à Blois." },
      { title: "Visibilité locale", text: "Fiche Google Business, pages et contenus pour être trouvé dans le Loir-et-Cher. Sans promesse de position." },
    ],
    steps: COMM_STEPS,
    forWhom: [
      { title: "Métiers du tourisme et de l’accueil", text: "Hébergements, restaurants, boutiques : une image soignée pour des clients qui choisissent souvent en ligne avant de venir." },
      { title: "Indépendants et professions libérales", text: "Un logo, un site clair et des cartes de visite qui inspirent confiance dès le premier contact." },
      { title: "TPE et PME du Loir-et-Cher", text: "Une communication cohérente sur tous les supports, sans multiplier les prestataires." },
    ],
    included: COMM_INCLUDED,
    local:
      "Le studio est installé à Fondettes, près de Tours, à environ une heure de Blois. Il travaille avec les entreprises de Blois, de Vineuil, de La Chaussée-Saint-Victor, de Saint-Gervais-la-Forêt, de Villebarou, de Mer et de tout le Loir-et-Cher. Antoine vient vous rencontrer chez vous ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      SOCIAL_FAQ,
      PRINT_FAQ,
      DEVIS_FAQ,
      { q: "Combien de propositions de logo recevrai-je ?", a: "Le nombre de pistes et d’allers-retours est précisé dans le devis, avant le début du travail. Vous savez ainsi à l’avance comment se déroule la création et quand elle se termine." },
      { q: "Que puis-je faire de mon logo une fois livré ?", a: "Les droits d’utilisation sont précisés dans le devis : vous savez avant de signer sur quels supports vous pouvez l’utiliser. Vous recevez les fichiers dans les formats utiles pour le web et l’impression." },
    ],
    links: [
      { href: "/agence-web-blois/", label: "Agence web à Blois" },
      { href: "/identite-visuelle-logo-tours/", label: "Logo et identité visuelle" },
      { href: "/referencement-naturel-tours/", label: "Référencement naturel" },
      { href: "/agence-communication-tours/", label: "Agence de communication à Tours" },
    ],
  },
];
