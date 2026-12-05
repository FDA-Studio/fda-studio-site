import type { Service } from "./services";
import { SHARED_STEPS } from "./local-shared";

/**
 * Pages par commune (vague 1, déc. 2026) : une page par commune, les cinq services en sections.
 * Chaque page a son propre contenu local (zones d'activités, tissu d'entreprises, trajet depuis
 * Fondettes) : jamais une copie où seul le nom change. Faits locaux tirés de sources publiques
 * (mairies, annonces d'immobilier d'entreprise) ; aucun client, chiffre ou prix inventé.
 * Ajouter les communes par vagues, après avoir vérifié l'indexation de la vague précédente.
 */

const INCLUDED = [
  "Un interlocuteur unique, Antoine, de la première idée au suivi",
  "Un premier rendez-vous chez vous et un devis détaillé, gratuits",
  "Un design sur mesure, pensé d’abord pour le téléphone",
  "Les bases du référencement local : balises, données structurées, fiche Google à relier",
  "Un nom de domaine, des accès et des données qui restent à votre nom",
];

const keywordsFor = (commune: string) => [
  `agence web ${commune}`,
  `création site internet ${commune}`,
  `agence communication ${commune}`,
  `référencement naturel ${commune}`,
  `agence SEO ${commune}`,
  `agent vocal IA ${commune}`,
  `chatbot IA ${commune}`,
];

const TOURS_LINKS = [
  { href: "/", label: "Agence web à Tours" },
  { href: "/creation-site-internet-tours/", label: "Création de site internet à Tours" },
  { href: "/referencement-naturel-tours/", label: "Référencement naturel à Tours" },
  { href: "/agent-vocal-chatbot-ia-tours/", label: "Agent vocal et chatbot IA" },
  { href: "/agence-communication-tours/", label: "Agence de communication à Tours" },
];

export const communePages: Service[] = [
  {
    slug: "agence-web-joue-les-tours",
    name: "Agence web à Joué-lès-Tours",
    title: "Agence web à Joué-lès-Tours : site, SEO et IA — FDA Studio",
    description:
      "Création de site internet, référencement, logo et agent vocal IA pour les entreprises de Joué-lès-Tours. Rendez-vous chez vous et devis gratuits.",
    keywords: keywordsFor("Joué-lès-Tours"),
    h1: ["Agence web et IA", "à Joué-lès-Tours"],
    headings: {
      offers: "Ce que nous faisons pour les entreprises de Joué-lès-Tours.",
      forWhom: "Pour qui, à Joué-lès-Tours.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Joué-lès-Tours et le sud de la métropole.",
      faq: "Questions fréquentes à Joué-lès-Tours.",
    },
    intro:
      "Joué-lès-Tours réunit un centre commerçant, plusieurs zones d’activités et de nombreux artisans. FDA Studio, installé à Fondettes, crée leurs sites internet, travaille leur référencement local, dessine leur logo et met en place des assistants IA qui répondent au téléphone ou sur le site.",
    serviceType: "Agence web, communication et intelligence artificielle",
    areaServed: ["Joué-lès-Tours", "Ballan-Miré", "Chambray-lès-Tours", "Tours", "Indre-et-Loire"],
    offers: [
      { title: "Création de site internet", text: "Site vitrine, boutique en ligne ou refonte, rapide sur téléphone, pour un commerce du centre comme pour une entreprise de la Liodière ou du pôle Gutenberg." },
      { title: "Référencement naturel (SEO)", text: "Être trouvé quand on cherche votre métier « à Joué-lès-Tours » : contenus, corrections techniques et fiche Google Business reliée au site. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Un assistant qui décroche quand vous êtes en intervention ou au comptoir, prend la demande ou le rendez-vous et vous envoie le résumé." },
      { title: "Communication : logo et identité visuelle", text: "Logo, couleurs et supports prêts à imprimer, pensés avec le site pour que votre entreprise soit reconnaissable partout." },
      { title: "Automatisation et outils sur mesure", text: "Devis, relances, saisie dans vos outils : les tâches répétitives prises en charge, pour une petite équipe comme pour une PME." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Commerces du centre-ville", text: "Horaires, nouveautés et accès à jour sur le téléphone de vos clients, et une fiche Google cohérente avec votre site." },
      { title: "Artisans et métiers d’art", text: "Joué-lès-Tours est labellisée Ville des métiers d’art : un site qui montre vos réalisations et votre savoir-faire, avec une demande de devis simple." },
      { title: "Entreprises des zones d’activités", text: "La Liodière, Gutenberg, Cugnot : un site clair pour vos clients professionnels et vos recrutements, et un accueil téléphonique qui ne laisse plus d’appel sans réponse." },
      { title: "Indépendants et professions libérales", text: "Présenter votre activité avec clarté et permettre la prise de rendez-vous en ligne." },
    ],
    included: INCLUDED,
    local:
      "Joué-lès-Tours est à une vingtaine de minutes de Fondettes par le périphérique. Antoine vient vous rencontrer sur place, au centre-ville comme dans les zones d’activités de la Liodière, de Gutenberg, de Cugnot ou de la Gare ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Venez-vous jusqu’à Joué-lès-Tours ?", a: "Oui. Antoine vient vous rencontrer dans vos locaux, que vous soyez au centre-ville ou dans une zone d’activités, à une vingtaine de minutes du studio. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Un site peut-il aider un commerce de Joué-lès-Tours face aux grandes enseignes ?", a: "Il aide vos clients à vous trouver et à venir : horaires, accès, produits ou services à jour, et une fiche Google reliée au site. Personne ne peut garantir une position, mais les bases du référencement local sont posées dès la conception." },
      { q: "Pouvez-vous mettre en valeur un savoir-faire d’artisan d’art ?", a: "Oui : galerie de réalisations, présentation de vos techniques et demande de devis ou de commande. Une boutique en ligne peut être ajoutée si vous vendez à distance." },
      { q: "Faites-vous aussi le logo et les supports imprimés ?", a: "Oui pour le logo, l’identité visuelle et les fichiers prêts à imprimer. L’impression elle-même n’est pas assurée : vous choisissez votre imprimeur." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
    links: TOURS_LINKS,
  },
  {
    slug: "agence-web-saint-cyr-sur-loire",
    name: "Agence web à Saint-Cyr-sur-Loire",
    title: "Agence web à Saint-Cyr-sur-Loire : site, SEO, IA — FDA Studio",
    description:
      "Site internet, référencement, logo et agent vocal IA pour les entreprises de Saint-Cyr-sur-Loire, par un studio voisin installé à Fondettes. Devis gratuit.",
    keywords: keywordsFor("Saint-Cyr-sur-Loire"),
    h1: ["Agence web et IA", "à Saint-Cyr-sur-Loire"],
    headings: {
      offers: "Ce que nous faisons pour les entreprises de Saint-Cyr-sur-Loire.",
      forWhom: "Pour qui, à Saint-Cyr-sur-Loire.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Saint-Cyr-sur-Loire, la commune voisine.",
      faq: "Questions fréquentes à Saint-Cyr-sur-Loire.",
    },
    intro:
      "Saint-Cyr-sur-Loire est la commune voisine de Fondettes, où FDA Studio est installé. Le studio crée les sites internet des entreprises saint-cyriennes, travaille leur référencement local, dessine leur identité visuelle et met en place des assistants IA pour l’accueil téléphonique et les demandes du site.",
    serviceType: "Agence web, communication et intelligence artificielle",
    areaServed: ["Saint-Cyr-sur-Loire", "Fondettes", "La Membrolle-sur-Choisille", "Tours", "Indre-et-Loire"],
    offers: [
      { title: "Création de site internet", text: "Site vitrine, boutique en ligne ou refonte pour les entreprises d’Equatop, de la Ménardière et du centre de Saint-Cyr : rapide, clair et pensé pour le téléphone." },
      { title: "Référencement naturel (SEO)", text: "Apparaître sur les recherches locales du nord de Tours : contenus ciblés, données structurées et fiche Google Business reliée au site. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "L’accueil téléphonique pris en charge pendant vos rendez-vous ou vos déplacements, avec un résumé de chaque appel envoyé à votre équipe." },
      { title: "Communication : logo et identité visuelle", text: "Un logo et une charte cohérents sur le site, les documents et la signalétique, livrés en fichiers prêts à imprimer." },
      { title: "Automatisation et outils sur mesure", text: "Demandes du site saisies dans votre CRM, devis préparés, relances envoyées : moins de ressaisie pour vos équipes." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Bureaux et sociétés de services d’Equatop", text: "Un site qui explique clairement votre offre à vos clients professionnels et aide à recruter." },
      { title: "Commerces et enseignes", text: "Des informations pratiques toujours à jour, et un site qui renforce votre fiche Google sur la carte." },
      { title: "Artisans et entreprises du bâtiment", text: "Montrer vos chantiers, recevoir des demandes de devis complètes et ne plus perdre les appels pris sur le terrain." },
      { title: "Cabinets et professions libérales", text: "Un premier accueil soigné, en ligne et au téléphone, sans interrompre vos rendez-vous." },
    ],
    included: INCLUDED,
    local:
      "Saint-Cyr-sur-Loire touche Fondettes : c’est la commune la plus proche du studio. Antoine vient vous rencontrer dans vos locaux, dans les zones d’Equatop ou de la Ménardière comme au centre-ville ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Pourquoi un studio de Fondettes pour une entreprise de Saint-Cyr-sur-Loire ?", a: "Parce qu’il est à quelques minutes : Antoine peut venir vous voir facilement, aussi souvent que le projet le demande, et rester votre seul interlocuteur du premier rendez-vous au suivi." },
      { q: "Pouvez-vous reprendre le site actuel de notre entreprise ?", a: "Oui. Une refonte conserve les adresses des pages et le référencement déjà acquis, avec des redirections quand une page change." },
      { q: "Un agent vocal peut-il répondre pour une petite équipe ?", a: "Oui. Il prend les appels simples (horaires, rendez-vous, message), transfère les appels importants pendant vos heures d’ouverture et vous envoie un résumé du reste." },
      { q: "Faites-vous aussi la communication sur les réseaux sociaux ?", a: "Non. FDA Studio crée le logo, l’identité visuelle, le site et les supports prêts à imprimer, mais ne gère pas les réseaux sociaux de ses clients." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
    links: TOURS_LINKS,
  },
  {
    slug: "agence-web-saint-avertin",
    name: "Agence web à Saint-Avertin",
    title: "Agence web à Saint-Avertin : site, SEO et IA — FDA Studio",
    description:
      "Site internet, référencement, logo et agent vocal IA pour les entreprises de Saint-Avertin et des Granges-Galand. Rendez-vous chez vous, devis gratuit.",
    keywords: keywordsFor("Saint-Avertin"),
    h1: ["Agence web et IA", "à Saint-Avertin"],
    headings: {
      offers: "Ce que nous faisons pour les entreprises de Saint-Avertin.",
      forWhom: "Pour qui, à Saint-Avertin.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Saint-Avertin et les Granges-Galand.",
      faq: "Questions fréquentes à Saint-Avertin.",
    },
    intro:
      "À Saint-Avertin, beaucoup d’entreprises de services travaillent dans le parc tertiaire des Granges-Galand ou la zone des Aubuis–Jean-Perrin. FDA Studio crée leurs sites internet, travaille leur référencement, dessine leur identité visuelle et met en place des assistants IA pour l’accueil téléphonique, les e-mails et les devis.",
    serviceType: "Agence web, communication et intelligence artificielle",
    areaServed: ["Saint-Avertin", "Chambray-lès-Tours", "Larçay", "Tours", "Indre-et-Loire"],
    offers: [
      { title: "Création de site internet", text: "Site vitrine ou refonte pour les sociétés de services, cabinets et entreprises du bâtiment de Saint-Avertin : clair pour vos clients, utile pour vos recrutements." },
      { title: "Référencement naturel (SEO)", text: "Être trouvé sur les recherches de votre métier dans le sud de l’agglomération tourangelle : contenus, technique et fiche Google Business. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Un standard qui décroche quand l’équipe est en rendez-vous, oriente l’appel et transmet un résumé, ou transfère l’appel quand c’est important." },
      { title: "Communication : logo et identité visuelle", text: "Logo, charte et documents commerciaux cohérents avec le site, livrés en fichiers prêts à imprimer." },
      { title: "Automatisation et outils sur mesure", text: "Demandes entrantes triées, devis préparés, relances envoyées, CRM sur mesure si vos outils actuels ne suivent plus." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Sociétés de services aux entreprises", text: "Expliquer clairement ce que vous faites et pour qui, et transformer les visites en demandes de rendez-vous." },
      { title: "Artisans et entreprises du bâtiment", text: "Montrer vos réalisations, recevoir des demandes de devis complètes et ne plus manquer les appels du chantier." },
      { title: "Cabinets et professions libérales", text: "Un accueil téléphonique et en ligne soigné, sans interrompre vos rendez-vous." },
      { title: "Commerces et restaurants", text: "Horaires, carte ou produits à jour, et un site qui renforce votre fiche Google." },
    ],
    included: INCLUDED,
    local:
      "Saint-Avertin est à une vingtaine de minutes de Fondettes par le périphérique. Antoine vient vous rencontrer dans vos locaux, aux Granges-Galand, aux Aubuis–Jean-Perrin ou au bord du Cher ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Faites-vous aussi le logo et l’identité visuelle ?", a: "Oui. Le logo, la charte graphique et les documents commerciaux sont créés par le même interlocuteur que le site, et livrés en fichiers prêts à imprimer." },
      { q: "Venez-vous aux Granges-Galand ?", a: "Oui. Antoine vient vous rencontrer dans vos bureaux, aux Granges-Galand comme ailleurs à Saint-Avertin. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Notre standard est saturé : un agent vocal peut-il aider ?", a: "Oui. Il répond aux questions simples, prend les messages et les rendez-vous, et transfère les appels importants selon vos règles. Votre équipe garde les échanges qui demandent du jugement." },
      { q: "Pouvez-vous relier le site à notre CRM ?", a: "Oui, dès que votre logiciel le permet (export ou API) : les demandes du site arrivent directement dans les bonnes fiches. Si vos outils ne suivent plus, un CRM sur mesure est possible." },
      { q: "Nos données restent-elles à notre nom ?", a: "Oui. Le nom de domaine, les accès et les données sont à votre nom, et vous restez libre de changer de prestataire." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
    links: TOURS_LINKS,
  },
  {
    slug: "agence-web-chambray-les-tours",
    name: "Agence web à Chambray-lès-Tours",
    title: "Agence web à Chambray-lès-Tours : site, SEO, IA — FDA Studio",
    description:
      "Site internet, référencement, logo et agent vocal IA pour les commerces et entreprises de Chambray-lès-Tours et de la Vrillonnerie. Devis gratuit.",
    keywords: keywordsFor("Chambray-lès-Tours"),
    h1: ["Agence web et IA", "à Chambray-lès-Tours"],
    headings: {
      offers: "Ce que nous faisons pour les entreprises de Chambray-lès-Tours.",
      forWhom: "Pour qui, à Chambray-lès-Tours.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Chambray-lès-Tours et la Vrillonnerie.",
      faq: "Questions fréquentes à Chambray-lès-Tours.",
    },
    intro:
      "Chambray-lès-Tours accueille l’une des plus grandes zones commerciales de la région, la Vrillonnerie, et des zones artisanales et industrielles le long de l’A10. FDA Studio crée les sites internet de ces commerces et entreprises, travaille leur référencement local, dessine leur identité visuelle et met en place des assistants IA qui répondent au téléphone.",
    serviceType: "Agence web, communication et intelligence artificielle",
    areaServed: ["Chambray-lès-Tours", "Saint-Avertin", "Joué-lès-Tours", "Veigné", "Tours", "Indre-et-Loire"],
    offers: [
      { title: "Création de site internet", text: "Site vitrine, boutique en ligne avec retrait en magasin ou refonte, pour les commerces de la Vrillonnerie comme pour les entreprises artisanales de la commune." },
      { title: "Référencement naturel (SEO)", text: "Ressortir quand on cherche votre activité dans le sud de Tours : fiche Google Business soignée, contenus ciblés et site rapide. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Les appels du magasin ou de l’atelier pris en charge pendant le service : horaires, disponibilité, prise de rendez-vous, résumé envoyé à l’équipe." },
      { title: "Communication : logo et identité visuelle", text: "Logo, charte et supports de magasin livrés en fichiers prêts à imprimer, cohérents avec le site." },
      { title: "Automatisation et outils sur mesure", text: "Commandes, devis et relances automatisés, catalogue relié à vos outils pour ne pas saisir deux fois." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Commerces et enseignes indépendantes", text: "Exister en ligne à côté des grandes enseignes : informations à jour, produits mis en avant, fiche Google cohérente." },
      { title: "Artisans et entreprises de la zone d’activités", text: "Un site qui présente vos réalisations et un accueil téléphonique qui ne laisse plus d’appel sans réponse." },
      { title: "Restaurants", text: "Carte, horaires et réservation faciles à trouver sur téléphone, et un assistant qui répond pendant le service." },
      { title: "Santé et services", text: "Prise de rendez-vous en ligne et accueil téléphonique soigné, sans interrompre les consultations." },
    ],
    included: INCLUDED,
    local:
      "Chambray-lès-Tours est à une vingtaine de minutes de Fondettes par le périphérique. Antoine vient vous rencontrer sur place, à la Vrillonnerie, aux Aubuis–Jean-Perrin ou au centre-ville ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Pouvez-vous créer le logo et l’identité visuelle du magasin ?", a: "Oui : logo, couleurs, typographies et supports de magasin, livrés en fichiers prêts à imprimer et repris sur le site. L’impression n’est pas assurée." },
      { q: "Pouvez-vous venir au magasin, à la Vrillonnerie ?", a: "Oui. Antoine vient vous rencontrer au magasin ou à l’atelier, à l’heure qui gêne le moins votre activité. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Faut-il une boutique en ligne pour un commerce de Chambray ?", a: "Pas toujours. Un site vitrine avec vos produits, vos horaires et la réservation ou le retrait en magasin suffit souvent. Le premier échange sert à choisir la bonne formule." },
      { q: "Un assistant peut-il répondre au téléphone pendant le rush ?", a: "Oui. Il répond aux questions courantes, prend les messages et les rendez-vous, et vous transfère les appels importants selon vos règles." },
      { q: "Le site m’aidera-t-il à apparaître sur Google Maps ?", a: "C’est la fiche Google Business Profile qui apparaît sur la carte. Le site la renforce : mêmes informations partout, contenus clairs, liens entre les deux." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
    links: TOURS_LINKS,
  },
  {
    slug: "agence-web-olivet",
    name: "Agence web à Olivet",
    title: "Agence web à Olivet (Loiret) : site, SEO et IA — FDA Studio",
    description:
      "Site internet, référencement, logo et agent vocal IA pour les entreprises d’Olivet et du sud d’Orléans. Antoine vient chez vous. Devis gratuit.",
    keywords: keywordsFor("Olivet"),
    h1: ["Agence web et IA", "à Olivet"],
    headings: {
      offers: "Ce que nous faisons pour les entreprises d’Olivet.",
      forWhom: "Pour qui, à Olivet.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Olivet et le sud de la métropole d’Orléans.",
      faq: "Questions fréquentes à Olivet.",
    },
    intro:
      "Au sud d’Orléans, Olivet réunit des parcs d’activités tertiaires et artisanaux, des Aulnaies au Moulin, et de nombreuses entreprises de services. FDA Studio crée leurs sites internet, travaille leur référencement local, dessine leur identité visuelle et met en place des assistants IA pour l’accueil téléphonique et les demandes en ligne.",
    serviceType: "Agence web, communication et intelligence artificielle",
    areaServed: ["Olivet", "Orléans", "Saint-Cyr-en-Val", "Saint-Hilaire-Saint-Mesmin", "Loiret", "Centre-Val de Loire"],
    offers: [
      { title: "Création de site internet", text: "Site vitrine, boutique en ligne ou refonte pour les entreprises des parcs des Aulnaies, des Provinces ou du Moulin, comme pour les commerces du bourg." },
      { title: "Référencement naturel (SEO)", text: "Être trouvé sur les recherches de votre métier à Olivet et dans la métropole d’Orléans : contenus, technique et fiche Google Business. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Un accueil téléphonique qui ne laisse plus d’appel sans réponse : renseignement, prise de rendez-vous, transfert des appels importants, résumé envoyé à l’équipe." },
      { title: "Communication : logo et identité visuelle", text: "Logo, charte et documents commerciaux cohérents avec le site, livrés en fichiers prêts à imprimer." },
      { title: "Automatisation et outils sur mesure", text: "Devis, relances et saisie dans vos outils automatisés, ou un CRM sur mesure pour suivre vos clients." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Sociétés de services et bureaux", text: "Un site qui explique clairement votre offre aux clients professionnels et soutient vos recrutements." },
      { title: "Artisans et entreprises du bâtiment", text: "Vos réalisations en avant, des demandes de devis complètes et plus d’appel manqué pendant les chantiers." },
      { title: "Commerces et restaurants", text: "Informations pratiques à jour, réservation ou commande en ligne, et une fiche Google cohérente avec le site." },
      { title: "Cabinets et professions libérales", text: "Prise de rendez-vous en ligne et accueil téléphonique soigné." },
    ],
    included: INCLUDED,
    local:
      "Olivet est à un peu plus d’une heure de Fondettes par l’autoroute. Antoine vient vous rencontrer sur place, comme partout dans le Loiret et le Centre-Val de Loire ; les points d’étape peuvent aussi se faire par téléphone ou en visio, pour ne pas vous faire perdre de temps. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Faites-vous aussi le logo et l’identité visuelle ?", a: "Oui. Le même interlocuteur crée votre logo et votre charte graphique, puis le site et les supports, livrés en fichiers prêts à imprimer." },
      { q: "Venez-vous vraiment jusqu’à Olivet ?", a: "Oui. Antoine se déplace chez ses clients dans tout le Centre-Val de Loire, Loiret compris. Le premier rendez-vous a lieu chez vous ; la suite peut se faire par téléphone ou en visio quand c’est plus pratique." },
      { q: "Pourquoi un studio de Touraine pour une entreprise d’Olivet ?", a: "Pour un seul interlocuteur qui fait à la fois le graphisme, le site, le référencement et l’intelligence artificielle, et qui suit votre projet de bout en bout." },
      { q: "Pouvez-vous reprendre notre site sans perdre notre référencement ?", a: "Oui. Les adresses des pages sont conservées ou redirigées, et les contenus qui fonctionnent sont repris." },
      { q: "Un agent vocal peut-il garder notre numéro actuel ?", a: "Oui. Les appels sont renvoyés vers l’agent depuis votre numéro actuel ; vos clients composent le même numéro qu’avant." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
    links: [
      { href: "/agence-web-orleans/", label: "Agence web et IA à Orléans" },
      { href: "/agence-ia-orleans/", label: "Agence IA à Orléans" },
      { href: "/referencement-naturel-tours/", label: "Référencement naturel" },
      { href: "/agent-vocal-chatbot-ia-tours/", label: "Agent vocal et chatbot IA" },
      { href: "/agence-communication-orleans/", label: "Agence de communication" },
    ],
  },
];

/* ---------- Le Mans (vague 2, déc. 2026) ---------- */

const LE_MANS_LINKS = [
  { href: "/agence-web-le-mans/", label: "Agence web et IA au Mans" },
  { href: "/agence-ia-le-mans/", label: "Agence IA au Mans" },
  { href: "/identite-visuelle-logo-tours/", label: "Logo et identité visuelle" },
  { href: "/agent-vocal-chatbot-ia-tours/", label: "Agent vocal et chatbot IA" },
  { href: "/agence-communication-le-mans/", label: "Agence de communication" },
];

type Commune = {
  slug: string;
  nom: string;
  /** « à Allonnes », « au Mans » */
  a: string;
  /** « d’Allonnes », « de Changé » */
  de: string;
  description: string;
  intro: string;
  areaServed: string[];
  site: string;
  seo: string;
  logo: string;
  ia: string;
  outils: string;
  forWhom: Service["forWhom"];
  local: string;
  localHeading: string;
  faq: Service["faq"];
  /** Département affiché dans le titre (Sarthe par défaut) */
  dept?: string;
  links?: Service["links"];
};

const communeLeMans = (c: Commune): Service => ({
  slug: c.slug,
  name: `Agence web ${c.a}`,
  title: `Agence web ${c.a} (${c.dept ?? "Sarthe"}) : site, logo, IA — FDA Studio`,
  description: c.description,
  keywords: keywordsFor(c.nom),
  h1: ["Agence web et IA", c.a],
  headings: {
    offers: `Ce que nous faisons pour les entreprises ${c.de}.`,
    forWhom: `Pour qui, ${c.a}.`,
    steps: "Comment nous travaillons ensemble.",
    included: "Ce que comprend chaque projet.",
    local: c.localHeading,
    faq: `Questions fréquentes ${c.a}.`,
  },
  intro: c.intro,
  serviceType: "Agence web, communication et intelligence artificielle",
  areaServed: c.areaServed,
  offers: [
    { title: "Création de site internet", text: c.site },
    { title: "Référencement naturel (SEO)", text: c.seo },
    { title: "Logo et identité visuelle", text: c.logo },
    { title: "Agent vocal et chatbot IA", text: c.ia },
    { title: "Automatisation et outils sur mesure", text: c.outils },
  ],
  steps: SHARED_STEPS,
  forWhom: c.forWhom,
  included: INCLUDED,
  local: c.local,
  faq: c.faq,
  demo: { href: "/#creations", label: "Voir les démos" },
  links: c.links ?? LE_MANS_LINKS,
});

const LOGO_FAQ = (de: string) => ({
  q: "Faites-vous aussi le logo et l’identité visuelle ?",
  a: `Oui. Le logo, les couleurs et la charte graphique des entreprises ${de} sont créés par le même interlocuteur que le site, et livrés en fichiers prêts à imprimer. L’impression n’est pas assurée.`,
});

const TRAJET = "à environ une heure de Fondettes par l’A28";
const SUIVI = "les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.";

communePages.push(
  communeLeMans({
    slug: "agence-web-allonnes",
    nom: "Allonnes",
    a: "à Allonnes",
    de: "d’Allonnes",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises d’Allonnes, au sud-ouest du Mans. Rendez-vous chez vous, devis gratuit.",
    intro: "Au sud-ouest du Mans, sur les bords de la Sarthe, Allonnes réunit commerces, artisans et entreprises installées dans ses zones d’activités, de l’Actiparc de la Ronde au Monné. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Allonnes", "Spay", "Le Mans", "Sarthe", "Pays de la Loire"],
    site: "Site vitrine, boutique en ligne ou refonte, pour les entreprises de l’Actiparc de la Ronde, du Monné ou des Trémelières comme pour les commerces du centre.",
    seo: "Être trouvé quand on cherche votre métier à Allonnes et dans le sud-ouest de l’agglomération mancelle : contenus, technique, fiche Google Business. Sans promesse de position.",
    logo: "Un logo et une charte qui tiennent sur un camion, un bâtiment industriel ou une plaquette de recrutement, livrés en fichiers prêts à imprimer.",
    ia: "L’accueil téléphonique d’une entreprise de production ou d’un atelier : commandes, horaires, messages, transfert vers la bonne personne.",
    outils: "Bons de commande, relances clients et suivi des devis automatisés, pour une équipe administrative souvent réduite.",
    forWhom: [
      { title: "Entreprises industrielles et logistiques", text: "Un site clair pour vos clients professionnels et vos recrutements, qui présente vos capacités sans jargon." },
      { title: "Artisans et entreprises du bâtiment", text: "Vos chantiers en avant, des demandes de devis complètes et plus d’appel manqué sur le terrain." },
      { title: "Commerces de proximité", text: "Horaires, services et nouveautés à jour, et une fiche Google cohérente avec le site." },
      { title: "Associations et structures locales", text: "Un site simple à tenir à jour soi-même, pour informer et recevoir les demandes." },
    ],
    localHeading: "Allonnes et le sud-ouest du Mans.",
    local: `Allonnes est ${TRAJET}. Antoine vient vous rencontrer sur place, dans les zones d’activités comme au centre-ville ; ${SUIVI}`,
    faq: [
      { q: "Pouvez-vous aider à recruter grâce au site ?", a: "Oui : une page carrières claire, qui présente vos métiers, vos locaux et vos offres, avec une candidature simple depuis le téléphone. C’est souvent la page la plus consultée d’un site industriel." },
      { q: "Une entreprise industrielle a-t-elle besoin d’un site soigné ?", a: "Oui : vos clients, vos fournisseurs et vos futurs salariés vous cherchent en ligne avant de vous appeler. Un site clair, rapide et à jour rassure et fait gagner du temps à tout le monde." },
      LOGO_FAQ("d’Allonnes"),
      { q: "Pouvez-vous reprendre notre site sans perdre notre référencement ?", a: "Oui. Les adresses des pages sont conservées ou redirigées, et les contenus qui fonctionnent sont repris." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-coulaines",
    nom: "Coulaines",
    a: "à Coulaines",
    de: "de Coulaines",
    description: "Site internet, logo, référencement et agent vocal IA pour les commerces et entreprises de Coulaines, au nord du Mans. Devis gratuit.",
    intro: "Au nord du Mans, Coulaines accueille une zone commerciale et des zones d’activités, des Croisettes à Champ Fleuri. FDA Studio crée les sites internet de leurs commerces et entreprises, dessine leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA qui répondent au téléphone.",
    areaServed: ["Coulaines", "Saint-Pavace", "Sargé-lès-le-Mans", "Le Mans", "Sarthe"],
    site: "Site vitrine, boutique en ligne avec retrait en magasin ou refonte, pour les commerces de la zone commerciale comme pour les entreprises des Croisettes ou de Champ Fleuri.",
    seo: "Ressortir quand on cherche votre activité au nord du Mans : fiche Google Business soignée, contenus ciblés et site rapide. Sans promesse de position.",
    logo: "Logo, enseigne et supports de magasin cohérents avec le site, pour être reconnu face aux grandes enseignes voisines.",
    ia: "Les appels du magasin pris pendant l’affluence : stocks, horaires, réservations, résumé envoyé à l’équipe.",
    outils: "Catalogue relié à vos outils, commandes et retraits en magasin suivis sans double saisie.",
    forWhom: [
      { title: "Commerces et enseignes indépendantes", text: "Exister en ligne à côté des grandes enseignes : informations à jour, produits mis en avant, fiche Google cohérente." },
      { title: "Entreprises des zones d’activités", text: "Un site qui présente vos services aux professionnels et un accueil téléphonique qui ne laisse plus d’appel sans réponse." },
      { title: "Restaurants", text: "Carte, horaires et réservation faciles à trouver sur téléphone." },
      { title: "Artisans", text: "Vos réalisations en avant et des demandes de devis complètes." },
    ],
    localHeading: "Coulaines et le nord du Mans.",
    local: `Coulaines est ${TRAJET}. Antoine vient vous rencontrer au magasin, à l’atelier ou au bureau ; ${SUIVI}`,
    faq: [
      { q: "Pouvez-vous venir au magasin, à Coulaines ?", a: "Oui. Antoine vient vous voir à l’heure qui gêne le moins votre activité. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Faut-il une boutique en ligne pour un commerce ?", a: "Pas toujours. Un site vitrine avec vos produits, vos horaires et la réservation ou le retrait en magasin suffit souvent. Le premier échange sert à choisir la bonne formule." },
      LOGO_FAQ("de Coulaines"),
      { q: "Le site m’aidera-t-il à apparaître sur Google Maps ?", a: "C’est la fiche Google Business Profile qui apparaît sur la carte. Le site la renforce : mêmes informations partout, contenus clairs, liens entre les deux." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-change",
    nom: "Changé",
    a: "à Changé",
    de: "de Changé",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Changé, au sud-est du Mans. Rendez-vous chez vous, devis gratuit.",
    intro: "Au sud-est du Mans, près du circuit, Changé compte de nombreux artisans et entreprises installés dans ses zones d’activités, de la Chenardière aux Ravalières. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour ne plus manquer d’appels.",
    areaServed: ["Changé", "Ruaudin", "Parigné-l’Évêque", "Le Mans", "Sarthe"],
    site: "Site vitrine ou refonte pour les artisans et entreprises de la Chenardière, des Ravalières ou du Perquoi, et pour les hébergements qui accueillent le public des courses.",
    seo: "Être trouvé quand on cherche votre métier à Changé et au sud-est du Mans : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Un logo d’artisan lisible sur le véhicule, les devis et les cartes de visite, ou l’identité d’un gîte pour ses annonces.",
    ia: "Un assistant qui répond quand vous êtes sur un chantier ou que le gîte est complet, et qui prend les demandes en anglais pendant les courses.",
    outils: "Demandes de devis et de réservation centralisées, confirmations et relances envoyées automatiquement.",
    forWhom: [
      { title: "Artisans et entreprises du bâtiment", text: "Montrer vos chantiers, recevoir des demandes de devis complètes et ne plus perdre les appels pris sur le terrain." },
      { title: "Industrie et services aux entreprises", text: "Un site clair pour vos clients professionnels et vos recrutements." },
      { title: "Gîtes et hébergements", text: "Un site avec vos disponibilités et une demande de réservation directe, notamment pendant les grandes courses du circuit." },
      { title: "Commerces de proximité", text: "Horaires et services à jour, et une fiche Google cohérente avec le site." },
    ],
    localHeading: "Changé et le sud-est du Mans.",
    local: `Changé est ${TRAJET}. Antoine vient vous rencontrer sur place, au bourg comme dans les zones d’activités ; ${SUIVI}`,
    faq: [
      { q: "Travaillez-vous avec des entreprises hors de Le Mans Métropole ?", a: "Oui. Changé, Parigné-l’Évêque ou Brette-les-Pins : Antoine se déplace dans toute la Sarthe, et le premier rendez-vous a lieu chez vous." },
      { q: "Un gîte peut-il recevoir des réservations directes sur son site ?", a: "Oui : disponibilités, photos, tarifs et demande de réservation transmise directement, en complément des plateformes que vous utilisez déjà." },
      LOGO_FAQ("de Changé"),
      { q: "Un agent vocal peut-il garder notre numéro actuel ?", a: "Oui. Les appels sont renvoyés vers l’agent depuis votre numéro actuel ; vos clients composent le même numéro qu’avant." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-arnage",
    nom: "Arnage",
    a: "à Arnage",
    de: "d’Arnage",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises d’Arnage et de la zone industrielle sud du Mans. Devis gratuit.",
    intro: "Au sud du Mans, au bord du circuit des 24 Heures, Arnage prolonge la zone industrielle sud de l’agglomération : industrie, automobile, logistique, commerce et services. FDA Studio crée les sites internet de ces entreprises, dessine leur logo et leur identité visuelle, travaille leur référencement et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Arnage", "Mulsanne", "Ruaudin", "Le Mans", "Sarthe"],
    site: "Site vitrine ou refonte pour les entreprises du boulevard Pierre-Lefaucheux et de la zone d’activité du Chêne, et pour les commerces du centre.",
    seo: "Apparaître sur les recherches de votre métier au sud du Mans : contenus ciblés, corrections techniques et fiche Google Business reliée au site. Sans promesse de position.",
    logo: "Une identité visuelle pour un garage, une entreprise mécanique ou logistique : logo, couleurs, documents et marquage en fichiers prêts à imprimer.",
    ia: "Un standard pour l’atelier ou le garage : prise de rendez-vous, suivi des demandes, transfert des appels urgents.",
    outils: "Planification des interventions, devis et relances automatisés, reliés à vos outils de gestion.",
    forWhom: [
      { title: "Entreprises de l’automobile et de la mécanique", text: "Un site qui montre vos savoir-faire et vos services, et un accueil téléphonique qui prend les demandes pendant que vous êtes à l’atelier." },
      { title: "Industrie et logistique", text: "Un site clair pour vos clients et vos recrutements, et des tâches administratives répétitives automatisées." },
      { title: "Hébergements proches du circuit", text: "Disponibilités, photos et demande de réservation directe, notamment pendant la semaine des 24 Heures." },
      { title: "Commerces et artisans", text: "Informations pratiques à jour et demandes de devis complètes." },
    ],
    localHeading: "Arnage et la zone industrielle sud.",
    local: `Arnage est ${TRAJET}. Antoine vient vous rencontrer sur place, dans la zone industrielle sud comme au centre-bourg ; ${SUIVI}`,
    faq: [
      { q: "Venez-vous dans la zone industrielle sud ?", a: "Oui. Antoine vient vous rencontrer dans vos locaux, à Arnage comme ailleurs dans la Sarthe. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Un garage ou un atelier peut-il utiliser un agent vocal ?", a: "Oui. Il répond pendant que vous avez les mains dans le moteur : horaires, prise de rendez-vous, message. Les appels importants vous sont transférés selon vos règles." },
      LOGO_FAQ("d’Arnage"),
      { q: "Le site peut-il être en anglais pour la clientèle des courses ?", a: "Oui, un site peut proposer une version anglaise, utile pour les hébergements et services qui accueillent le public international du circuit." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-mulsanne",
    nom: "Mulsanne",
    a: "à Mulsanne",
    de: "de Mulsanne",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Mulsanne, au sud du Mans, près du circuit. Devis gratuit.",
    intro: "Au sud du Mans, traversée par le circuit des 24 Heures, Mulsanne réunit commerces, artisans et entreprises installés dans ses zones de Bellevue, du Sablon et du Cormier. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA qui répondent au téléphone.",
    areaServed: ["Mulsanne", "Ruaudin", "Teloché", "Arnage", "Le Mans", "Sarthe"],
    site: "Site vitrine, boutique en ligne ou refonte, pour les entreprises de Bellevue et du Sablon comme pour les commerces de la zone du Cormier.",
    seo: "Être trouvé quand on cherche votre activité à Mulsanne et au sud du Mans : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Logo, carte et supports aux couleurs de votre commerce, de votre restaurant ou de votre hébergement, en français comme en anglais.",
    ia: "Un assistant qui tient la ligne pendant les grandes affluences, répond en français ou en anglais et prend les réservations.",
    outils: "Réservations, confirmations et avis clients demandés automatiquement après le séjour ou le repas.",
    forWhom: [
      { title: "Commerces de la zone du Cormier", text: "Informations à jour, produits mis en avant et une fiche Google cohérente avec le site." },
      { title: "Artisans et entreprises du bâtiment", text: "Vos réalisations en avant, des demandes de devis complètes et plus d’appel manqué." },
      { title: "Hébergements et restauration", text: "Disponibilités, carte et réservation faciles à trouver, en français et en anglais pour le public des courses." },
      { title: "Services aux particuliers", text: "Prise de rendez-vous en ligne et accueil téléphonique soigné." },
    ],
    localHeading: "Mulsanne et le sud du Mans.",
    local: `Mulsanne est ${TRAJET}. Antoine vient vous rencontrer sur place ; ${SUIVI}`,
    faq: [
      { q: "Combien de temps faut-il pour être prêt avant la saison des courses ?", a: "En général quelques semaines pour un site vitrine. Le calendrier est fixé dans le devis : mieux vaut s’y prendre plusieurs mois avant les grandes dates du circuit." },
      { q: "Pouvez-vous faire un site en français et en anglais ?", a: "Oui. Une version anglaise est utile pour les hébergements, restaurants et services qui accueillent le public international du circuit." },
      LOGO_FAQ("de Mulsanne"),
      { q: "Un assistant peut-il répondre pendant les périodes de forte affluence ?", a: "Oui. Il répond aux questions courantes, prend les messages et les réservations, et peut répondre à plusieurs appels en même temps." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-ruaudin",
    nom: "Ruaudin",
    a: "à Ruaudin",
    de: "de Ruaudin",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Ruaudin, au sud-est du Mans. Rendez-vous chez vous, devis gratuit.",
    intro: "Au sud-est du Mans, entre Mulsanne et Changé, Ruaudin accueille des entreprises dans la zone des Hunaudières, en bordure du circuit, et de nombreux artisans. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Ruaudin", "Mulsanne", "Changé", "Le Mans", "Sarthe"],
    site: "Site vitrine ou refonte pour les entreprises de la zone des Hunaudières et les artisans de la commune, rapide et pensé pour le téléphone.",
    seo: "Être trouvé quand on cherche votre métier à Ruaudin et dans le sud-est de l’agglomération : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Un logo simple et reconnaissable pour un artisan ou un indépendant, décliné sur le site, les devis et les cartes de visite.",
    ia: "L’assistant qui décroche quand vous êtes seul sur un chantier et vous envoie un résumé clair de chaque demande.",
    outils: "Devis préparés à partir des demandes du site, relances et rappels de rendez-vous envoyés sans y penser.",
    forWhom: [
      { title: "Artisans et entreprises du bâtiment", text: "Vos chantiers en avant, des demandes de devis complètes et un assistant qui répond quand vous êtes sur le terrain." },
      { title: "Entreprises de la zone des Hunaudières", text: "Un site clair pour vos clients professionnels et vos recrutements." },
      { title: "Indépendants et professions libérales", text: "Présenter votre activité et permettre la prise de rendez-vous en ligne." },
      { title: "Hébergements proches du circuit", text: "Disponibilités et demande de réservation directe sur votre propre site." },
    ],
    localHeading: "Ruaudin et le sud-est du Mans.",
    local: `Ruaudin est ${TRAJET}. Antoine vient vous rencontrer sur place ; ${SUIVI}`,
    faq: [
      { q: "Le premier rendez-vous engage-t-il à quelque chose ?", a: "Non. Antoine vient vous voir à Ruaudin, écoute votre besoin et vous envoie ensuite un devis détaillé et gratuit. Vous décidez après." },
      { q: "Un artisan seul a-t-il intérêt à avoir un site ?", a: "Oui : la plupart des clients cherchent un artisan sur leur téléphone avant d’appeler. Un site simple avec vos réalisations et une demande de devis vous apporte des demandes plus complètes." },
      LOGO_FAQ("de Ruaudin"),
      { q: "Pourrai-je modifier mon site moi-même ?", a: "Si vous le souhaitez, oui : un espace d’édition simple permet de changer vos textes et vos photos. Sinon, les mises à jour peuvent être faites pour vous." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-yvre-l-eveque",
    nom: "Yvré-l’Évêque",
    a: "à Yvré-l’Évêque",
    de: "d’Yvré-l’Évêque",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises d’Yvré-l’Évêque, à l’est du Mans. Rendez-vous chez vous, devis gratuit.",
    intro: "À l’est du Mans, Yvré-l’Évêque réunit des entreprises de services, des professions libérales, des artisans et des commerces, dans un cadre où nature et patrimoine se mêlent. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Yvré-l’Évêque", "Champagné", "Sargé-lès-le-Mans", "Le Mans", "Sarthe"],
    site: "Site vitrine ou refonte pour les sociétés de services, cabinets, artisans et commerces d’Yvré-l’Évêque, clair et rapide sur téléphone.",
    seo: "Apparaître sur les recherches de votre métier à l’est du Mans : contenus ciblés, technique et fiche Google Business. Sans promesse de position.",
    logo: "Une identité sobre pour un cabinet ou une société de conseil, ou plus chaleureuse pour un lieu de réception : logo, charte, documents.",
    ia: "Un premier accueil téléphonique soigné pour un cabinet : prise de rendez-vous, informations pratiques, messages filtrés.",
    outils: "Rendez-vous, comptes rendus et relances préparés automatiquement, relus et validés par vous.",
    forWhom: [
      { title: "Sociétés de services et conseil", text: "Expliquer clairement ce que vous faites et pour qui, et transformer les visites en rendez-vous." },
      { title: "Cabinets et professions libérales", text: "Un accueil soigné en ligne et au téléphone, sans interrompre vos rendez-vous." },
      { title: "Artisans et entreprises du bâtiment", text: "Vos réalisations en avant et des demandes de devis complètes." },
      { title: "Lieux de réception et hébergements", text: "Photos, disponibilités et demande de réservation directe sur votre site." },
    ],
    localHeading: "Yvré-l’Évêque et l’est du Mans.",
    local: `Yvré-l’Évêque est ${TRAJET}. Antoine vient vous rencontrer sur place ; ${SUIVI}`,
    faq: [
      { q: "Un lieu de réception peut-il présenter ses espaces en ligne ?", a: "Oui : photos, capacités, formules et demande de devis ou de visite, avec un site rapide qui donne envie de se déplacer." },
      { q: "Un cabinet peut-il proposer la prise de rendez-vous en ligne ?", a: "Oui, avec l’outil que vous utilisez déjà ou un module simple relié à votre agenda. Un assistant IA peut aussi prendre les rendez-vous par téléphone." },
      LOGO_FAQ("d’Yvré-l’Évêque"),
      { q: "Nos données restent-elles à notre nom ?", a: "Oui. Le nom de domaine, les accès et les données sont à votre nom, et vous restez libre de changer de prestataire." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-sarge-les-le-mans",
    nom: "Sargé-lès-le-Mans",
    a: "à Sargé-lès-le-Mans",
    de: "de Sargé-lès-le-Mans",
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Sargé-lès-le-Mans et de la zone de la Pointe. Devis gratuit.",
    intro: "Au nord-est du Mans, Sargé-lès-le-Mans accueille plus d’une centaine d’entreprises, notamment dans le parc d’activités de la Pointe, et un club d’entreprises local. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement et met en place des assistants IA pour l’accueil téléphonique et les demandes du site.",
    areaServed: ["Sargé-lès-le-Mans", "Coulaines", "Yvré-l’Évêque", "Le Mans", "Sarthe"],
    site: "Site vitrine ou refonte pour les entreprises du parc d’activités de la Pointe et les artisans de la commune, clair pour vos clients et utile pour recruter.",
    seo: "Être trouvé sur les recherches de votre métier au nord-est du Mans : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Logo, charte et plaquettes pour une PME du parc de la Pointe, pensés pour les clients comme pour les candidats.",
    ia: "Un standard qui oriente les appels entre les services, prend les messages et transfère les urgences.",
    outils: "Demandes du site dans votre CRM, devis préparés et relances envoyées : moins de ressaisie pour vos équipes.",
    forWhom: [
      { title: "Entreprises du parc de la Pointe", text: "Un site professionnel pour vos clients et vos recrutements, et un accueil téléphonique qui ne laisse plus d’appel sans réponse." },
      { title: "Artisans et entreprises du bâtiment", text: "Vos chantiers en avant et des demandes de devis complètes." },
      { title: "Sociétés de services", text: "Une offre expliquée simplement, et des demandes qui arrivent directement dans votre CRM." },
      { title: "Commerces de proximité", text: "Horaires et services à jour, et une fiche Google cohérente avec le site." },
    ],
    localHeading: "Sargé-lès-le-Mans et le nord-est du Mans.",
    local: `Sargé-lès-le-Mans est ${TRAJET}. Antoine vient vous rencontrer sur place, au parc de la Pointe comme au bourg ; ${SUIVI}`,
    faq: [
      { q: "Venez-vous au parc d’activités de la Pointe ?", a: "Oui. Antoine vient vous rencontrer dans vos locaux, à Sargé-lès-le-Mans comme ailleurs dans la Sarthe. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Pouvez-vous relier le site à notre CRM ?", a: "Oui, dès que votre logiciel le permet (export ou API) : les demandes du site arrivent directement dans les bonnes fiches. Un CRM sur mesure est aussi possible." },
      LOGO_FAQ("de Sargé-lès-le-Mans"),
      { q: "Un agent vocal peut-il transférer les appels importants ?", a: "Oui. Il qualifie la demande puis vous transfère l’appel pendant vos heures d’ouverture, ou propose un rendez-vous quand vous n’êtes pas disponible." },
    ],
  }),
);

/* ---------- Blois (vague 3, déc. 2026) ---------- */

const BLOIS_LINKS = [
  { href: "/agence-web-blois/", label: "Agence web à Blois" },
  { href: "/identite-visuelle-logo-tours/", label: "Logo et identité visuelle" },
  { href: "/referencement-naturel-tours/", label: "Référencement naturel" },
  { href: "/agent-vocal-chatbot-ia-tours/", label: "Agent vocal et chatbot IA" },
  { href: "/agence-communication-blois/", label: "Agence de communication" },
];

const BLOIS_SUIVI = "les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.";

communePages.push(
  communeLeMans({
    slug: "agence-web-vineuil",
    nom: "Vineuil",
    a: "à Vineuil",
    de: "de Vineuil",
    dept: "Loir-et-Cher",
    links: BLOIS_LINKS,
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Vineuil, au sud de Blois. Rendez-vous chez vous, devis gratuit.",
    intro: "Voisine de Blois, de l’autre côté de la Loire, Vineuil réunit artisans, commerces et entreprises installées dans sa zone industrielle et ses zones d’activités, à deux pas de la rocade. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Vineuil", "Saint-Claude-de-Diray", "Saint-Gervais-la-Forêt", "Blois", "Loir-et-Cher"],
    site: "Site vitrine ou refonte pour les entreprises de la zone industrielle de Vineuil et de la zone des Sorbiers, comme pour les artisans et commerces du bourg.",
    seo: "Être trouvé quand on cherche votre métier à Vineuil et au sud de Blois : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Un logo et une charte qui vont sur le véhicule, le bâtiment et les devis, pour une entreprise familiale comme pour une PME, en fichiers prêts à imprimer.",
    ia: "Un assistant qui décroche quand vous êtes en intervention, prend les demandes de devis et vous envoie un résumé clair.",
    outils: "Devis, factures de relance et suivi des chantiers automatisés, reliés à vos outils de gestion.",
    forWhom: [
      { title: "Artisans et entreprises du bâtiment", text: "Vos chantiers en avant, des demandes de devis complètes et plus d’appel manqué sur le terrain." },
      { title: "PME de la zone industrielle", text: "Un site clair pour vos clients professionnels, vos fournisseurs et vos recrutements." },
      { title: "Commerces de proximité", text: "Horaires et services à jour, et une fiche Google cohérente avec le site." },
      { title: "Indépendants", text: "Une présentation simple de votre activité et une prise de contact rapide." },
    ],
    localHeading: "Vineuil et le sud de Blois.",
    local: `Vineuil est à environ une heure de Fondettes par l’A10. Antoine vient vous rencontrer sur place, dans les zones d’activités comme au bourg ; ${BLOIS_SUIVI}`,
    faq: [
      { q: "Venez-vous jusqu’à Vineuil ?", a: "Oui. Antoine se déplace chez ses clients dans tout le Loir-et-Cher et le Centre-Val de Loire. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Une entreprise familiale a-t-elle besoin d’un nouveau site ?", a: "Souvent, oui : un site ancien, lent ou difficile à lire sur téléphone fait perdre des demandes. Une refonte garde ce qui fonctionne et modernise le reste, sans perdre le référencement acquis." },
      LOGO_FAQ("de Vineuil"),
      { q: "Pourrai-je modifier mon site moi-même ?", a: "Si vous le souhaitez, oui : un espace d’édition simple permet de changer vos textes, vos photos et vos réalisations. Sinon, les mises à jour peuvent être faites pour vous." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-la-chaussee-saint-victor",
    nom: "La Chaussée-Saint-Victor",
    a: "à La Chaussée-Saint-Victor",
    de: "de La Chaussée-Saint-Victor",
    dept: "Loir-et-Cher",
    links: BLOIS_LINKS,
    description: "Site internet, logo, référencement et agent vocal IA pour les commerces et entreprises de La Chaussée-Saint-Victor, au nord de Blois. Devis gratuit.",
    intro: "Au nord de Blois, près de l’échangeur de l’A10, La Chaussée-Saint-Victor est l’une des communes de l’agglomération qui comptent le plus d’entreprises : parcs d’activités le long de l’autoroute, commerces et zone commerciale. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement et met en place des assistants IA qui répondent au téléphone.",
    areaServed: ["La Chaussée-Saint-Victor", "Saint-Denis-sur-Loire", "Villebarou", "Blois", "Loir-et-Cher"],
    site: "Site vitrine, boutique en ligne ou refonte, pour les entreprises des parcs d’activités de l’A10 et des Châteaux comme pour les commerces de la commune.",
    seo: "Ressortir quand on cherche votre activité au nord de Blois : fiche Google Business soignée, contenus ciblés et site rapide. Sans promesse de position.",
    logo: "Logo, enseigne et supports de magasin ou de flotte, cohérents avec le site, pour être reconnu depuis la route comme en ligne.",
    ia: "Les appels du magasin ou du dépôt pris en charge pendant l’affluence : disponibilités, horaires, rendez-vous, résumé à l’équipe.",
    outils: "Commandes, retraits et relances suivis sans double saisie, catalogue relié à vos outils.",
    forWhom: [
      { title: "Commerces et enseignes indépendantes", text: "Informations à jour, produits mis en avant et une fiche Google cohérente avec le site." },
      { title: "Entreprises des parcs d’activités", text: "Un site professionnel pour vos clients et vos recrutements, et un accueil téléphonique qui ne laisse plus d’appel sans réponse." },
      { title: "Transport et logistique", text: "Présenter vos services et vos capacités clairement, et automatiser les demandes de devis." },
      { title: "Artisans", text: "Vos réalisations en avant et des demandes de devis complètes." },
    ],
    localHeading: "La Chaussée-Saint-Victor et le nord de Blois.",
    local: `La Chaussée-Saint-Victor est à environ une heure de Fondettes par l’A10. Antoine vient vous rencontrer au magasin, au dépôt ou au bureau ; ${BLOIS_SUIVI}`,
    faq: [
      { q: "Pouvez-vous venir dans nos locaux, près de l’A10 ?", a: "Oui. Antoine vient vous rencontrer sur place, à l’heure qui gêne le moins votre activité. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Faut-il une boutique en ligne pour un commerce ?", a: "Pas toujours. Un site vitrine avec vos produits, vos horaires et la réservation ou le retrait en magasin suffit souvent. Le premier échange sert à choisir la bonne formule." },
      LOGO_FAQ("de La Chaussée-Saint-Victor"),
      { q: "Pouvez-vous automatiser nos demandes de devis ?", a: "Oui : un formulaire qui pose les bonnes questions, une demande enregistrée dans vos outils et un devis préparé que vous relisez avant envoi." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-saint-gervais-la-foret",
    nom: "Saint-Gervais-la-Forêt",
    a: "à Saint-Gervais-la-Forêt",
    de: "de Saint-Gervais-la-Forêt",
    dept: "Loir-et-Cher",
    links: BLOIS_LINKS,
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Saint-Gervais-la-Forêt, au sud de Blois. Devis gratuit.",
    intro: "Au sud de Blois, à la croisée des routes de Sologne, Saint-Gervais-la-Forêt accueille une zone commerciale reliée à la rocade et des zones d’activités, de l’Aubépin aux Clouzeaux. FDA Studio crée les sites internet de leurs commerces et entreprises, dessine leur logo et leur identité visuelle, travaille leur référencement local et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Saint-Gervais-la-Forêt", "Vineuil", "Cellettes", "Blois", "Loir-et-Cher"],
    site: "Site vitrine, boutique en ligne ou refonte pour les commerces de la zone commerciale et les entreprises de l’Aubépin, des Clouzeaux ou des Perrières.",
    seo: "Être trouvé quand on cherche votre activité au sud de Blois et vers la Sologne : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Une identité visuelle pour un commerce, une salle de sport ou un service : logo, couleurs, enseigne et supports en fichiers prêts à imprimer.",
    ia: "Un assistant qui répond aux questions courantes, prend les inscriptions ou les rendez-vous et transfère les appels importants.",
    outils: "Inscriptions, rendez-vous et rappels automatisés, avec un suivi clair des demandes reçues.",
    forWhom: [
      { title: "Commerces de la zone commerciale", text: "Exister en ligne à côté des grandes enseignes : informations à jour et fiche Google cohérente." },
      { title: "Salles de sport et services aux particuliers", text: "Planning, tarifs et inscription ou réservation en ligne, sur téléphone." },
      { title: "Entreprises des zones d’activités", text: "Un site clair pour vos clients professionnels et vos recrutements." },
      { title: "Artisans", text: "Vos réalisations en avant et des demandes de devis complètes." },
    ],
    localHeading: "Saint-Gervais-la-Forêt et la porte de la Sologne.",
    local: `Saint-Gervais-la-Forêt est à environ une heure de Fondettes. Antoine vient vous rencontrer sur place ; ${BLOIS_SUIVI}`,
    faq: [
      { q: "Venez-vous jusqu’à Saint-Gervais-la-Forêt ?", a: "Oui. Antoine se déplace chez ses clients dans tout le Loir-et-Cher. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Une salle de sport peut-elle proposer l’inscription en ligne ?", a: "Oui : planning, tarifs et inscription ou réservation depuis le téléphone, reliés à l’outil que vous utilisez déjà quand c’est possible." },
      LOGO_FAQ("de Saint-Gervais-la-Forêt"),
      { q: "Le site m’aidera-t-il à apparaître sur Google Maps ?", a: "C’est la fiche Google Business Profile qui apparaît sur la carte. Le site la renforce : mêmes informations partout, contenus clairs, liens entre les deux." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-villebarou",
    nom: "Villebarou",
    a: "à Villebarou",
    de: "de Villebarou",
    dept: "Loir-et-Cher",
    links: BLOIS_LINKS,
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Villebarou et du parc d’activités Blois Nord. Devis gratuit.",
    intro: "Au nord-ouest de Blois, Villebarou accueille une partie du parc d’activités Blois Nord et un nouveau parc d’activités commerciales, celui de la vallée Pasquier. FDA Studio crée les sites internet de leurs entreprises et commerces, dessine leur logo et leur identité visuelle, travaille leur référencement et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Villebarou", "La Chaussée-Saint-Victor", "Saint-Sulpice-de-Pommeray", "Blois", "Loir-et-Cher"],
    site: "Site vitrine ou refonte pour les entreprises du parc d’activités Blois Nord et les commerces de la vallée Pasquier, rapide et pensé pour le téléphone.",
    seo: "Apparaître sur les recherches de votre métier au nord de Blois : contenus ciblés, technique et fiche Google Business. Sans promesse de position.",
    logo: "Logo, charte et documents pour une PME industrielle ou un commerce qui s’installe : une image nette dès l’ouverture, en fichiers prêts à imprimer.",
    ia: "Un standard qui oriente les appels, prend les messages et transfère les demandes urgentes à la bonne personne.",
    outils: "Demandes du site dans votre CRM, devis préparés, relances envoyées : moins de ressaisie pour l’équipe.",
    forWhom: [
      { title: "Entreprises du parc d’activités Blois Nord", text: "Un site professionnel pour vos clients et vos recrutements." },
      { title: "Commerces qui s’installent", text: "Une identité, un site et une fiche Google prêts pour l’ouverture." },
      { title: "Industrie et services aux entreprises", text: "Une offre expliquée simplement et des demandes qualifiées." },
      { title: "Artisans", text: "Vos réalisations en avant et des demandes de devis complètes." },
    ],
    localHeading: "Villebarou et le nord-ouest de Blois.",
    local: `Villebarou est à environ une heure de Fondettes par l’A10. Antoine vient vous rencontrer sur place, au parc d’activités comme au bourg ; ${BLOIS_SUIVI}`,
    faq: [
      { q: "Venez-vous au parc d’activités Blois Nord ?", a: "Oui. Antoine vient vous rencontrer dans vos locaux. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Nous ouvrons un commerce : par quoi commencer ?", a: "Par le logo et l’identité visuelle, puis la fiche Google et un site simple, prêts pour l’ouverture. Le premier échange permet de fixer l’ordre et le calendrier." },
      LOGO_FAQ("de Villebarou"),
      { q: "Un agent vocal peut-il garder notre numéro actuel ?", a: "Oui. Les appels sont renvoyés vers l’agent depuis votre numéro actuel ; vos clients composent le même numéro qu’avant." },
    ],
  }),
  communeLeMans({
    slug: "agence-web-mer",
    nom: "Mer",
    a: "à Mer",
    de: "de Mer",
    dept: "Loir-et-Cher",
    links: BLOIS_LINKS,
    description: "Site internet, logo, référencement et agent vocal IA pour les entreprises de Mer et du parc des Portes de Chambord. Devis gratuit.",
    intro: "Entre Blois et Orléans, au bord de l’A10, Mer accueille le parc industriel et logistique des Portes de Chambord, où se sont installées de grandes plateformes logistiques, ainsi que des commerces et artisans. FDA Studio crée leurs sites internet, leur logo et leur identité visuelle, travaille leur référencement et met en place des assistants IA pour l’accueil téléphonique.",
    areaServed: ["Mer", "Muides-sur-Loire", "Suèvres", "Blois", "Loir-et-Cher"],
    site: "Site vitrine ou refonte pour les entreprises du parc des Portes de Chambord et pour les commerces, artisans et hébergements de Mer.",
    seo: "Être trouvé quand on cherche votre activité entre Blois et Beaugency : contenus, technique et fiche Google Business. Sans promesse de position.",
    logo: "Une identité visuelle pour une entreprise logistique ou un commerce du centre : logo, couleurs, documents et signalétique en fichiers prêts à imprimer.",
    ia: "Un accueil téléphonique qui ne laisse plus d’appel sans réponse : renseignements, rendez-vous, transfert des appels importants.",
    outils: "Suivi des demandes, plannings et relances automatisés, reliés à vos outils de gestion.",
    forWhom: [
      { title: "Logistique et industrie", text: "Un site clair pour vos clients et surtout pour vos recrutements, avec une candidature simple depuis le téléphone." },
      { title: "Commerces et artisans du centre", text: "Informations à jour, réalisations en avant et fiche Google cohérente." },
      { title: "Hébergements proches de Chambord", text: "Photos, disponibilités et demande de réservation directe sur votre site." },
      { title: "Services aux entreprises", text: "Une offre expliquée simplement et des demandes qui arrivent au bon endroit." },
    ],
    localHeading: "Mer et les Portes de Chambord.",
    local: `Mer est à un peu plus d’une heure de Fondettes par l’A10. Antoine vient vous rencontrer sur place ; ${BLOIS_SUIVI}`,
    faq: [
      { q: "Venez-vous jusqu’à Mer ?", a: "Oui. Antoine se déplace chez ses clients dans tout le Loir-et-Cher et le Centre-Val de Loire. Le premier rendez-vous et le devis sont gratuits." },
      { q: "Un site peut-il nous aider à recruter ?", a: "Oui : une page carrières claire, qui présente vos métiers et vos offres, avec une candidature simple depuis le téléphone. Pour la logistique et l’industrie, c’est souvent la page la plus utile." },
      LOGO_FAQ("de Mer"),
      { q: "Un hébergement peut-il recevoir des réservations directes ?", a: "Oui : disponibilités, photos, tarifs et demande de réservation transmise directement, en complément des plateformes que vous utilisez déjà." },
    ],
  }),
);
