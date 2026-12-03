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
    ],
  },
];
