import type { Service } from "./services";
import { communePages } from "./commune-pages";
import { communicationPages } from "./communication-pages";
import { SHARED_STEPS } from "./local-shared";
import { citySearches } from "./city-searches";

/**
 * Pages locales : une page par ville (Orléans, Le Mans, Blois) et une page par métier de client
 * (Tours, Orléans, Le Mans). Même gabarit que les pages de service, contenu propre à chaque
 * public : jamais une copie où seule la ville change. Contenu factuel uniquement : aucun client,
 * chiffre, délai ou prix inventé. Tours est déjà couvert par les trois pages de service.
 */

const CITIES = ["Tours", "Orléans", "Le Mans"];



/** Réponses aux questions que Google pose aux entreprises qui cherchent une agence web (mode IA). */
const WEB_FAQ: Service["faq"] = [
  { q: "Quels types de sites créez-vous ?", a: "Des sites vitrines, des boutiques en ligne, des pages uniques pour une offre ou une campagne, des sites avec prise de rendez-vous ou demande de réservation, et des refontes de sites existants. Le premier échange sert à choisir la formule adaptée à votre activité." },
  { q: "Qui s’occupe de mon projet ?", a: "Antoine, le fondateur de FDA Studio, du premier rendez-vous à la mise en ligne puis au suivi. Vous n’avez qu’un interlocuteur, qui connaît votre dossier de bout en bout." },
  { q: "Le premier rendez-vous et le devis sont-ils payants ?", a: "Non. Le premier échange et le devis détaillé sont gratuits. Antoine vient vous rencontrer chez vous, partout dans le Centre-Val de Loire et dans la Sarthe, ou échange avec vous par téléphone ou en visio, comme vous préférez." },
  { q: "Pouvez-vous aussi créer le logo et travailler le référencement ?", a: "Oui. Le logo et l’identité visuelle, les textes du site construits avec vous à partir de votre activité, et le référencement local sont pris en charge par le même interlocuteur. L’impression n’est pas assurée : vous recevez des fichiers prêts à imprimer." },
  { q: "Pourrai-je modifier mon site moi-même ?", a: "Si vous le souhaitez, oui : un espace d’édition simple permet de changer vos textes, vos photos ou vos actualités. Pour les sites qui évoluent peu, nous pouvons aussi nous charger des mises à jour." },
  { q: "Serai-je propriétaire de mon site ?", a: "Oui. Le nom de domaine est enregistré à votre nom et vous recevez les accès à votre site. Vous restez libre de changer de prestataire." },
  { q: "Combien de temps faut-il pour créer un site ?", a: "Cela dépend de l’ampleur du projet : en général quelques semaines pour un site vitrine, davantage pour une boutique en ligne. Le calendrier est fixé dans le devis, avant le début du travail." },
  { q: "Que se passe-t-il après la mise en ligne ?", a: "Le suivi continue avec le même interlocuteur : ajustements, nouvelles pages, évolutions et améliorations du référencement au fil du temps." },
];

export const localPages: Service[] = [
  {
    slug: "agence-web-orleans",
    searches: citySearches("orleans"),
    name: "Agence web et IA à Orléans",
    title: "Agence web et IA pour les entreprises d’Orléans — FDA Studio",
    description:
      "Sites internet, graphisme, référencement et IA pour les entreprises d’Orléans et du Loiret : site rapide, logo, agent vocal, automatisation. Devis gratuit.",
    keywords: ["agence web Orléans", "création site internet Orléans", "graphiste Orléans", "agence SEO Orléans", "agence IA Orléans", "agent vocal Orléans", "développement application Orléans", "site internet Loiret"],
    h1: ["Agence web et IA", "pour les entreprises d’Orléans"],
    headings: {
      offers: "Ce que nous réalisons pour les entreprises d’Orléans.",
      forWhom: "Pour qui, dans le Loiret.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Orléans, le Loiret et le Centre-Val de Loire.",
      faq: "Questions fréquentes des entreprises d’Orléans.",
    },
    intro:
      "FDA Studio accompagne les entreprises d’Orléans et du Loiret dans leurs projets numériques : site internet, application mobile ou web, et intelligence artificielle intégrée au quotidien, comme un agent vocal qui répond au téléphone ou l’automatisation des tâches répétitives.",
    serviceType: "Agence web et intelligence artificielle",
    areaServed: ["Orléans", "Olivet", "Saint-Jean-de-Braye", "Fleury-les-Aubrais", "Saran", "Saint-Jean-de-la-Ruelle", "La Chapelle-Saint-Mesmin", "Loiret", "Centre-Val de Loire"],
    links: [
      { href: "/creation-site-internet-orleans/", label: "Création de site internet à Orléans" },
      { href: "/refonte-site-internet-orleans/", label: "Refonte de site internet à Orléans" },
      { href: "/agence-web-olivet/", label: "Agence web à Olivet" },
      { href: "/agence-communication-orleans/", label: "Agence de communication" },
    ],
    offers: [
      { title: "Site internet", text: "Site vitrine, boutique en ligne ou refonte : rapide, pensé pour le téléphone et construit pour être trouvé sur Google à Orléans." },
      { title: "Agent vocal", text: "Un assistant qui décroche quand vous ne pouvez pas, comprend la demande, prend le rendez-vous et vous transmet le résumé." },
      { title: "Automatisation", text: "Relances, devis, e-mails, saisie dans vos outils : les tâches qui reviennent chaque semaine, faites sans vous." },
      { title: "Application", text: "Application mobile ou outil web sur mesure pour vos clients ou votre équipe." },
      { title: "Graphiste : logo et identité visuelle", text: "Logo, charte graphique et supports aux couleurs de votre entreprise, pensés avec votre site pour une image cohérente partout." },
      { title: "Référencement naturel (SEO)", text: "Audit, corrections techniques, contenus et fiche Google Business pour être trouvé quand on cherche votre métier à Orléans. Sans promesse de position." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Commerces et restaurants du centre-ville", text: "Être trouvé sur le téléphone de vos clients, afficher des informations à jour et prendre les réservations sans décrocher à chaque appel." },
      { title: "Artisans de la métropole", text: "Ne plus perdre une demande de devis quand vous êtes sur un chantier, et présenter vos réalisations." },
      { title: "PME et entreprises de services", text: "Gagner du temps sur l’administratif et transformer les visites du site en demandes qualifiées pour l’équipe commerciale." },
    ],
    included: [
      "Un interlocuteur unique, de la première idée à la mise en service",
      "Un design sur mesure, sans modèle recyclé",
      "Un affichage pensé d’abord pour le téléphone",
      "Les bases du référencement local : balises, données structurées, fiche Google à relier",
      "Vos données protégées et des accès qui restent à votre nom",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et travaille avec les entreprises d’Orléans, d’Olivet, de Saint-Jean-de-Braye, de Fleury-les-Aubrais, de Saran, de Saint-Jean-de-la-Ruelle, de La Chapelle-Saint-Mesmin et de tout le Loiret. Antoine vient vous rencontrer chez vous, à Orléans comme dans tout le Centre-Val de Loire ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Travaillez-vous vraiment avec des entreprises d’Orléans sans y avoir de bureau ?", a: "Oui. Antoine vient vous rencontrer à Orléans et dans tout le Loiret, et le suivi peut aussi se faire par téléphone ou en visio. Vous avez un interlocuteur unique, joignable directement." },
      { q: "Combien coûte un projet ?", a: "Cela dépend de ce que vous voulez faire. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Mon site sera-t-il visible à Orléans sur Google ?", a: "Le référencement local est pris en compte dès la conception : contenus ciblés sur votre activité et votre zone, données structurées, fiche Google Business Profile reliée au site. Personne ne peut garantir une position, mais toutes les bases sont posées." },
      { q: "Faites-vous le référencement et le graphisme pour des entreprises d’Orléans ?", a: "Oui. Le même interlocuteur crée votre logo et votre identité visuelle, construit le site et travaille son référencement sur les recherches locales d’Orléans et du Loiret." },
      { q: "Un agent vocal peut-il remplacer notre secrétariat ?", a: "Il prend en charge les appels simples et répétitifs (horaires, prise de rendez-vous, prise de message) et vous transmet le reste. Il complète une équipe plutôt qu’il ne la remplace." },
      ...WEB_FAQ,
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  {
    slug: "agence-web-le-mans",
    searches: citySearches("le-mans"),
    name: "Agence web et IA au Mans",
    title: "Agence web et IA pour les entreprises du Mans — FDA Studio",
    description:
      "Sites internet, graphisme, référencement et IA pour les entreprises du Mans et de la Sarthe : site rapide, logo, agent vocal, automatisation. Devis gratuit.",
    keywords: ["agence web Le Mans", "création site internet Le Mans", "graphiste Le Mans", "agence SEO Le Mans", "agence IA Le Mans", "agent vocal Le Mans", "développement application Le Mans", "site internet Sarthe"],
    h1: ["Agence web et IA", "pour les entreprises du Mans"],
    headings: {
      offers: "Ce que nous réalisons pour les entreprises du Mans.",
      forWhom: "Pour qui, en Sarthe.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Le Mans et la Sarthe.",
      faq: "Questions fréquentes des entreprises du Mans.",
    },
    intro:
      "FDA Studio accompagne les entreprises du Mans et de la Sarthe : un site internet qui amène des demandes, une application quand il en faut une, et l’intelligence artificielle pour décharger l’équipe des appels et des tâches qui reviennent sans cesse.",
    serviceType: "Agence web et intelligence artificielle",
    areaServed: ["Le Mans", "Allonnes", "Coulaines", "Arnage", "Changé", "Sargé-lès-le-Mans", "Sarthe", "Pays de la Loire"],
    links: [
      { href: "/creation-site-internet-le-mans/", label: "Création de site internet au Mans" },
      { href: "/refonte-site-internet-le-mans/", label: "Refonte de site internet au Mans" },
      { href: "/agence-web-allonnes/", label: "Allonnes" },
      { href: "/agence-web-coulaines/", label: "Coulaines" },
      { href: "/agence-web-change/", label: "Changé" },
      { href: "/agence-web-arnage/", label: "Arnage" },
      { href: "/agence-web-mulsanne/", label: "Mulsanne" },
      { href: "/agence-web-ruaudin/", label: "Ruaudin" },
      { href: "/agence-web-yvre-l-eveque/", label: "Yvré-l’Évêque" },
      { href: "/agence-web-sarge-les-le-mans/", label: "Sargé-lès-le-Mans" },
      { href: "/agence-communication-le-mans/", label: "Agence de communication" },
    ],
    offers: [
      { title: "Site internet", text: "Site vitrine, boutique en ligne ou refonte, rapide sur téléphone et préparé pour les recherches locales au Mans." },
      { title: "Agent vocal", text: "Les appels pris même quand l’équipe est occupée : demande comprise, rendez-vous posé, résumé envoyé." },
      { title: "Automatisation", text: "Devis, relances, comptes rendus, saisie dans le CRM : moins de copier-coller, plus de temps pour vos clients." },
      { title: "Application", text: "Application mobile ou outil interne sur mesure, relié à vos données." },
      { title: "Graphiste : logo et identité visuelle", text: "Un logo et une charte graphique qui vous ressemblent, déclinés sur votre site, vos réseaux et vos documents." },
      { title: "Référencement naturel (SEO)", text: "Audit, corrections techniques, contenus et fiche Google Business pour apparaître quand on cherche votre métier au Mans. Sans promesse de position." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Entreprises industrielles et de services", text: "Des outils sur mesure pour suivre l’activité, et un site qui présente clairement votre savoir-faire aux clients comme aux recrues." },
      { title: "Artisans et entreprises du bâtiment", text: "Répondre à chaque demande, même pendant les chantiers, et montrer des réalisations qui rassurent." },
      { title: "Commerces, hôtels et restaurants", text: "Être bien visible sur Google, prendre les réservations et répondre aux questions courantes à toute heure." },
    ],
    included: [
      "Un interlocuteur unique, de la première idée à la mise en service",
      "Un design sur mesure, sans modèle recyclé",
      "Un affichage pensé d’abord pour le téléphone",
      "Les bases du référencement local : balises, données structurées, fiche Google à relier",
      "Vos données protégées et des accès qui restent à votre nom",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et travaille avec les entreprises du Mans, d’Allonnes, de Coulaines, d’Arnage, de Changé, de Sargé-lès-le-Mans et de toute la Sarthe. Antoine vient vous rencontrer chez vous, au Mans comme dans toute la Sarthe ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Pourquoi une agence de Touraine pour une entreprise du Mans ?", a: "Pour un interlocuteur unique qui maîtrise à la fois le site, l’application et l’intelligence artificielle. Antoine vient vous rencontrer au Mans et dans toute la Sarthe, et le suivi peut aussi se faire par téléphone ou en visio." },
      { q: "Combien coûte un projet ?", a: "Cela dépend de ce que vous voulez faire. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Pouvez-vous reprendre notre site existant ?", a: "Oui, en conservant les adresses des pages et le référencement déjà acquis." },
      { q: "Faites-vous le référencement et le graphisme pour des entreprises du Mans ?", a: "Oui. Le même interlocuteur crée votre logo et votre identité visuelle, construit le site et travaille son référencement sur les recherches locales du Mans et de la Sarthe." },
      { q: "L’intelligence artificielle est-elle utile pour une petite entreprise ?", a: "Souvent oui, sur des tâches précises : répondre au téléphone, trier les e-mails, préparer des devis ou des comptes rendus. Nous commençons par ce qui vous fait perdre le plus de temps." },
      ...WEB_FAQ,
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  {
    slug: "agence-web-blois",
    searches: citySearches("blois"),
    name: "Agence web et graphiste à Blois",
    title: "Agence web et graphiste à Blois — FDA Studio",
    description:
      "Sites internet, logo et identité visuelle, référencement et IA pour les entreprises de Blois et du Loir-et-Cher. Un seul interlocuteur, devis gratuit.",
    keywords: ["agence web Blois", "création site internet Blois", "graphiste Blois", "agence SEO Blois", "agent vocal Blois", "site internet Loir-et-Cher"],
    h1: ["Agence web et graphiste", "pour les entreprises de Blois"],
    headings: {
      offers: "Ce que nous réalisons pour les entreprises de Blois.",
      forWhom: "Pour qui, dans le Loir-et-Cher.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Blois et le Loir-et-Cher.",
      faq: "Questions fréquentes des entreprises de Blois.",
    },
    intro:
      "Blois est sur la Loire, entre Tours et Orléans, deux villes où le studio travaille déjà. FDA Studio accompagne les entreprises de Blois et du Loir-et-Cher de la première image jusqu’aux outils du quotidien : logo et identité visuelle, site internet pensé pour être trouvé sur Google, et intelligence artificielle pour ne plus manquer un appel.",
    serviceType: "Agence web, graphisme et intelligence artificielle",
    areaServed: ["Blois", "Vineuil", "La Chaussée-Saint-Victor", "Saint-Gervais-la-Forêt", "Loir-et-Cher", "Centre-Val de Loire"],
    links: [
      { href: "/creation-site-internet-blois/", label: "Création de site internet à Blois" },
      { href: "/refonte-site-internet-blois/", label: "Refonte de site internet à Blois" },
      { href: "/agence-web-vineuil/", label: "Vineuil" },
      { href: "/agence-web-la-chaussee-saint-victor/", label: "La Chaussée-Saint-Victor" },
      { href: "/agence-web-saint-gervais-la-foret/", label: "Saint-Gervais-la-Forêt" },
      { href: "/agence-web-villebarou/", label: "Villebarou" },
      { href: "/agence-web-mer/", label: "Mer" },
      { href: "/agence-communication-blois/", label: "Agence de communication" },
    ],
    offers: [
      { title: "Site internet", text: "Site vitrine, réservation ou boutique en ligne : rapide sur téléphone, à jour, et construit pour les recherches locales à Blois." },
      { title: "Graphiste : logo et identité visuelle", text: "Un logo, des couleurs et une charte graphique créés pour votre entreprise, puis déclinés sur le site, les réseaux et vos documents." },
      { title: "Référencement naturel (SEO)", text: "Fiche Google Business, contenus et corrections techniques pour apparaître quand un client cherche votre métier à Blois. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Les appels et les questions des visiteurs pris à toute heure : demande comprise, rendez-vous ou rappel noté, résumé transmis." },
      { title: "Automatisation", text: "Devis, relances, e-mails et saisie dans vos outils : les tâches qui reviennent chaque semaine, faites sans vous." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Hébergements, restaurants et activités de loisirs", text: "Une clientèle qui réserve depuis son téléphone, souvent la veille : des informations claires, des réservations simples et des réponses en dehors des heures d’ouverture." },
      { title: "Artisans du Blésois", text: "Ne plus perdre une demande de devis pendant un chantier, et montrer vos réalisations à ceux qui cherchent un artisan près de chez eux." },
      { title: "Commerces et entreprises de services", text: "Une image soignée, un site qui inspire confiance et des demandes qui arrivent directement dans vos outils." },
    ],
    included: [
      "Un interlocuteur unique pour le logo, le site et la suite",
      "Un design sur mesure, sans modèle recyclé",
      "Un affichage pensé d’abord pour le téléphone",
      "Les bases du référencement local : balises, données structurées, fiche Google à relier",
      "Vos données protégées et des accès qui restent à votre nom",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, à environ une heure de Blois. Il travaille avec les entreprises de Blois, de Vineuil, de La Chaussée-Saint-Victor, de Saint-Gervais-la-Forêt et de tout le Loir-et-Cher. Antoine vient vous rencontrer chez vous ; les points d’étape peuvent aussi se faire par téléphone ou en visio. Le studio ne reçoit pas de public.",
    faq: [
      { q: "Pourquoi un studio de Touraine pour une entreprise de Blois ?", a: "Pour un seul interlocuteur qui fait à la fois le graphisme, le site et l’intelligence artificielle. Blois est à environ une heure du studio : Antoine vient vous rencontrer chez vous, et le suivi peut aussi se faire par téléphone ou en visio." },
      { q: "Combien coûte un projet ?", a: "Cela dépend de ce que vous voulez faire. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Pouvez-vous créer seulement un logo ?", a: "Oui. Le logo et l’identité visuelle peuvent être un projet à part entière ; le site peut venir ensuite, dans la même charte." },
      { q: "Mon site sera-t-il visible à Blois sur Google ?", a: "Le référencement local est prévu dès la conception : contenus ciblés sur votre activité et votre zone, données structurées, fiche Google Business Profile reliée au site. Personne ne peut garantir une position, mais toutes les bases sont posées." },
      ...WEB_FAQ,
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  {
    slug: "agence-web-fondettes",
    name: "Agence web à Fondettes",
    title: "Agence web à Fondettes (37230) — FDA Studio",
    description:
      "Agence web et IA basée à Fondettes : site internet, logo, référencement et agent vocal pour les entreprises de Fondettes et du nord-ouest de Tours. Devis gratuit.",
    keywords: ["agence web Fondettes", "création site internet Fondettes", "graphiste Fondettes", "agence SEO Fondettes", "site internet 37230", "agence web Saint-Cyr-sur-Loire"],
    h1: ["Agence web à Fondettes", "site internet, graphisme et IA"],
    headings: {
      offers: "Ce que nous réalisons pour les entreprises de Fondettes.",
      forWhom: "Pour qui, autour de Fondettes.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet.",
      local: "Fondettes et le nord-ouest de Tours.",
      faq: "Questions fréquentes des entreprises de Fondettes.",
    },
    intro:
      "FDA Studio est une agence web et IA immatriculée à Fondettes (37230). Le studio crée des sites internet, des logos et des identités visuelles, travaille le référencement local et met en place des outils d’intelligence artificielle pour les entreprises de Fondettes et des communes voisines. Tout se fait à distance, en visio et par téléphone : pas besoin de vous déplacer.",
    serviceType: "Agence web, graphisme et intelligence artificielle",
    areaServed: ["Fondettes", "Saint-Cyr-sur-Loire", "Luynes", "Saint-Étienne-de-Chigny", "La Membrolle-sur-Choisille", "Tours", "Indre-et-Loire"],
    offers: [
      { title: "Site internet", text: "Site vitrine, réservation ou boutique en ligne : rapide sur téléphone, facile à mettre à jour et construit pour être trouvé à Fondettes et à Tours." },
      { title: "Graphiste : logo et identité visuelle", text: "Un logo, des couleurs et une charte graphique créés pour votre entreprise, puis déclinés sur le site, les réseaux et vos documents." },
      { title: "Référencement naturel (SEO)", text: "Fiche Google Business, contenus et corrections techniques pour apparaître quand on cherche votre métier autour de Fondettes. Sans promesse de position." },
      { title: "Agent vocal et chatbot IA", text: "Les appels et les questions des visiteurs pris à toute heure : demande comprise, rendez-vous ou rappel noté, résumé transmis." },
      { title: "Automatisation", text: "Devis, relances, e-mails et saisie dans vos outils : les tâches qui reviennent chaque semaine, faites sans vous." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Artisans et entreprises du bâtiment", text: "Ne plus perdre une demande de devis pendant un chantier, et montrer vos réalisations à ceux qui cherchent un artisan près de chez eux." },
      { title: "Commerces et entreprises de services", text: "Une image soignée, un site qui inspire confiance et des demandes qui arrivent directement dans vos outils." },
      { title: "Professions libérales et indépendants", text: "Un site clair, une prise de rendez-vous simple et un téléphone qui ne sonne plus pendant les consultations." },
    ],
    included: [
      "Un interlocuteur unique pour le logo, le site et la suite",
      "Un design sur mesure, sans modèle recyclé",
      "Un affichage pensé d’abord pour le téléphone",
      "Les bases du référencement local : balises, données structurées, fiche Google à relier",
      "Vos données protégées et des accès qui restent à votre nom",
    ],
    local:
      "Le studio est immatriculé à Fondettes, au nord-ouest de Tours, et ne reçoit pas de public : Antoine vient vous rencontrer chez vous, ou échange avec vous par téléphone, en visio et par e-mail. Le studio accompagne les entreprises de Fondettes, de Saint-Cyr-sur-Loire, de Luynes, de Saint-Étienne-de-Chigny, de La Membrolle-sur-Choisille et de toute la métropole de Tours.",
    faq: [
      { q: "Faut-il venir au studio ?", a: "Non, le studio ne reçoit pas de public. Antoine vient vous rencontrer chez vous, à Fondettes et dans toute la métropole de Tours, ou échange avec vous par téléphone, en visio et par e-mail." },
      { q: "Combien coûte un projet ?", a: "Cela dépend de ce que vous voulez faire. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Pouvez-vous créer seulement un logo ?", a: "Oui. Le logo et l’identité visuelle peuvent être un projet à part entière ; le site peut venir ensuite, dans la même charte." },
      { q: "Mon site sera-t-il visible à Fondettes sur Google ?", a: "Le référencement local est prévu dès la conception : contenus ciblés sur votre activité et votre zone, données structurées, fiche Google Business Profile reliée au site. Personne ne peut garantir une position, mais toutes les bases sont posées." },
      ...WEB_FAQ,
    ],
    links: [
      { href: "/", label: "Agence web à Tours" },
      { href: "/creation-site-internet-tours/", label: "Création de site internet à Tours" },
      { href: "/referencement-naturel-tours/", label: "Référencement naturel à Tours" },
      { href: "/agence-communication-tours/", label: "Agence de communication à Tours" },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  {
    slug: "agence-ia-orleans",
    name: "Agence IA à Orléans",
    title: "Agence IA à Orléans — Agent vocal, chatbot, automatisation",
    description:
      "IA pour les entreprises d’Orléans et du Loiret : agent vocal qui répond au téléphone, chatbot, automatisation des e-mails et du CRM. Devis gratuit.",
    keywords: ["agence IA Orléans", "intelligence artificielle entreprise Orléans", "agent vocal Orléans", "chatbot Orléans", "automatisation entreprise Orléans", "IA PME Loiret"],
    h1: ["Agence IA", "pour les entreprises d’Orléans"],
    headings: {
      offers: "L’IA que nous mettons en place à Orléans.",
      forWhom: "Pour qui, dans le Loiret.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet d’IA.",
      local: "Orléans, le Loiret et le Centre-Val de Loire.",
      faq: "Questions fréquentes sur l’IA à Orléans.",
    },
    intro:
      "FDA Studio intègre l’intelligence artificielle dans le quotidien des entreprises d’Orléans et du Loiret : un agent vocal qui décroche quand l’équipe est occupée, un assistant qui répond aux questions de vos clients, des demandes saisies sans copier-coller. Des outils branchés sur ce que vous utilisez déjà, avec un humain qui garde la main.",
    serviceType: "Intégration de l'intelligence artificielle",
    areaServed: ["Orléans", "Olivet", "Saint-Jean-de-Braye", "Saran", "Fleury-les-Aubrais", "Loiret", "Centre-Val de Loire"],
    offers: [
      { title: "Agent vocal", text: "Il répond à chaque appel, comprend la demande, prend ou déplace le rendez-vous et vous envoie un résumé." },
      { title: "Chatbot sur votre site", text: "Un assistant qui répond à partir de vos documents et transmet à la bonne personne quand il ne sait pas." },
      { title: "Tri des e-mails et des demandes", text: "Les messages entrants sont lus, classés, résumés et rangés dans votre CRM, prêts à être traités." },
      { title: "Automatisation des tâches répétitives", text: "Devis, relances, comptes rendus, saisie entre logiciels : ce qui revient chaque semaine se fait sans vous." },
      { title: "Logo et identité visuelle", text: "Logo, charte graphique et supports aux couleurs de votre entreprise d’Orléans, pensés avec votre site et vos outils." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Entreprises de logistique et de distribution", text: "Suivi des demandes, réponses aux questions courantes de clients et de transporteurs, saisie des commandes reçues par e-mail." },
      { title: "Cabinets et entreprises de services", text: "Moins d’appels interrompus, des rendez-vous pris sans aller-retour, des comptes rendus préparés pour relecture." },
      { title: "Commerces et artisans de la métropole", text: "Un téléphone qui répond pendant le service ou le chantier, et aucune demande de devis perdue." },
    ],
    included: [
      "Un diagnostic des tâches où l’IA fait gagner du temps, et de celles où elle n’a pas sa place",
      "Un essai sur de vrais cas avant le déploiement",
      "Le branchement sur vos outils : téléphonie, e-mails, agenda, CRM",
      "Une validation humaine pour les décisions importantes",
      "Des données traitées au strict nécessaire et des accès à votre nom",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, à un peu plus d’une heure d’Orléans par l’autoroute. Nous accompagnons les entreprises d’Orléans, d’Olivet, de Saint-Jean-de-Braye, de Saran, de Fleury-les-Aubrais et de tout le Loiret : Antoine vient chez vous, et le suivi peut aussi se faire par téléphone ou en visio.",
    faq: [
      { q: "Faites-vous aussi le logo et l’identité visuelle à Orléans ?", a: "Oui. Le même interlocuteur crée votre logo et votre charte graphique, construit votre site et met en place vos outils d’IA." },
      { q: "Faut-il de grandes quantités de données pour utiliser l’IA ?", a: "Non. Un agent vocal ou un chatbot fonctionne à partir de vos informations pratiques, de vos documents et de vos règles. Le diagnostic de départ permet de vérifier ce dont vous disposez." },
      { q: "Les appels et les données de mes clients sont-ils protégés ?", a: "Les données sont traitées au strict nécessaire, pour l’usage prévu, et vos clients sont informés qu’ils échangent avec un assistant. Nous vous aidons à le faire figurer dans votre politique de confidentialité." },
      { q: "Combien coûte un projet d’IA ?", a: "Cela dépend de l’outil et des branchements. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Peut-on essayer avant de s’engager ?", a: "Oui. Les démonstrations du site sont jouables, et chaque projet commence par un essai sur vos propres cas." },
    ],
    demo: { href: "/#creations", label: "Écouter l’agent vocal" },
  },
  {
    slug: "agence-ia-le-mans",
    name: "Agence IA au Mans",
    title: "Agence IA au Mans — Agent vocal, chatbot, automatisation",
    description:
      "Intelligence artificielle pour les entreprises du Mans et de la Sarthe : agent vocal, chatbot, automatisation des devis, des e-mails et du CRM. Devis gratuit.",
    keywords: ["agence IA Le Mans", "intelligence artificielle entreprise Le Mans", "agent vocal Le Mans", "chatbot Le Mans", "automatisation entreprise Sarthe", "IA PME Sarthe"],
    h1: ["Agence IA", "pour les entreprises du Mans"],
    headings: {
      offers: "L’IA que nous mettons en place au Mans.",
      forWhom: "Pour qui, en Sarthe.",
      steps: "Comment nous travaillons ensemble.",
      included: "Ce que comprend chaque projet d’IA.",
      local: "Le Mans, la Sarthe et les Pays de la Loire.",
      faq: "Questions fréquentes sur l’IA au Mans.",
    },
    intro:
      "FDA Studio aide les entreprises du Mans et de la Sarthe à confier à l’intelligence artificielle les tâches qui leur prennent du temps sans créer de valeur : répondre au téléphone, trier les demandes, préparer les devis, relancer. Chaque outil est branché sur votre organisation actuelle et reste sous votre contrôle.",
    serviceType: "Intégration de l'intelligence artificielle",
    areaServed: ["Le Mans", "Allonnes", "Coulaines", "Arnage", "Changé", "Sargé-lès-le-Mans", "Sarthe", "Pays de la Loire"],
    offers: [
      { title: "Agent vocal", text: "Les appels pris même quand l’atelier ou le bureau est occupé : demande comprise, rendez-vous posé, résumé envoyé." },
      { title: "Préparation des devis", text: "Les informations d’une demande sont réunies et un brouillon de devis est préparé pour validation." },
      { title: "Assistant pour vos clients", text: "Un chatbot qui répond aux questions fréquentes sur votre site, à partir de vos propres documents." },
      { title: "Automatisation entre logiciels", text: "E-mails, CRM, facturation, agenda : les informations circulent sans ressaisie." },
      { title: "Logo et identité visuelle", text: "Logo, charte graphique et supports aux couleurs de votre entreprise du Mans, pensés avec votre site et vos outils." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Entreprises industrielles et sous-traitants", text: "Demandes de prix, suivis de commande et comptes rendus : moins de temps administratif pour les équipes techniques." },
      { title: "Entreprises du bâtiment et artisans", text: "Chaque appel pris pendant les chantiers, et les demandes de devis complètes avant la visite." },
      { title: "Agences, cabinets et services", text: "Des rendez-vous pris sans aller-retour, des e-mails triés et des suivis clients plus réguliers." },
    ],
    included: [
      "Un diagnostic des tâches à confier à l’IA, chiffré en temps gagné estimé avec vous",
      "Un essai sur de vrais cas avant le déploiement",
      "Le branchement sur vos outils existants",
      "Une validation humaine pour les décisions importantes",
      "Des données traitées au strict nécessaire et des accès à votre nom",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, à environ une heure du Mans par l’autoroute. Nous accompagnons les entreprises du Mans, d’Allonnes, de Coulaines, d’Arnage et de toute la Sarthe : Antoine vient chez vous, et le suivi peut aussi se faire par téléphone ou en visio.",
    faq: [
      { q: "Faites-vous aussi le logo et l’identité visuelle au Mans ?", a: "Oui. Le même interlocuteur crée votre logo et votre charte graphique, construit votre site et met en place vos outils d’IA." },
      { q: "L’IA va-t-elle remplacer mes salariés ?", a: "Elle prend en charge les tâches répétitives : décrocher pour un horaire, ressaisir une commande, relancer un devis. Vos équipes gardent les échanges et les décisions qui demandent du jugement." },
      { q: "Mes logiciels actuels sont-ils compatibles ?", a: "Dans la plupart des cas, oui, dès qu’ils proposent un export ou une API. Nous le vérifions pendant le diagnostic, avant tout engagement." },
      { q: "Combien coûte un projet d’IA ?", a: "Cela dépend de l’outil et des branchements. Après un premier échange, vous recevez un devis détaillé et gratuit." },
      { q: "Peut-on commencer petit ?", a: "C’est ce que nous recommandons : un premier outil sur une tâche précise, mesuré sur quelques semaines, puis la suite selon les résultats." },
    ],
    demo: { href: "/#creations", label: "Écouter l’agent vocal" },
  },
  {
    slug: "agent-vocal-artisans-tours",
    name: "Agent vocal pour artisans",
    title: "Agent vocal pour artisans à Tours, Orléans, Le Mans",
    description:
      "Un agent vocal IA qui répond quand vous êtes sur un chantier : demande comprise, rendez-vous pris, résumé envoyé. Artisans de Tours, Orléans et Le Mans.",
    keywords: ["agent vocal artisan", "standard téléphonique artisan Tours", "secrétariat téléphonique artisan", "agent vocal IA Orléans", "répondeur intelligent artisan Le Mans", "prise de rendez-vous automatique"],
    h1: ["Agent vocal pour artisans", "à Tours, Orléans et Le Mans"],
    headings: {
      offers: "Ce que fait l’agent vocal pour un artisan.",
      forWhom: "Pour quels métiers.",
      steps: "Comment nous le mettons en place.",
      included: "Ce que comprend la mise en place.",
      local: "Pour les artisans de Tours, d’Orléans, du Mans et des alentours.",
      faq: "Questions fréquentes des artisans.",
    },
    intro:
      "Sur un chantier, sur une échelle ou au volant, il est difficile de décrocher. Un agent vocal répond à votre place, comprend ce que veut la personne, prend le rendez-vous ou le message et vous envoie un résumé clair. Vous rappelez quand vous pouvez, en sachant déjà de quoi il s’agit.",
    serviceType: "Agent vocal IA pour artisans",
    areaServed: CITIES,
    offers: [
      { title: "Répondre à chaque appel", text: "L’agent décroche quand vous êtes occupé, à la voix de votre entreprise, poliment et sans attente." },
      { title: "Comprendre la demande", text: "Type de travaux, adresse, urgence, disponibilités : l’agent pose les bonnes questions selon votre métier." },
      { title: "Prendre le rendez-vous", text: "Visite ou devis, posé directement dans votre agenda selon vos créneaux." },
      { title: "Vous résumer l’appel", text: "Un message clair par SMS ou e-mail, et la demande rangée dans votre outil de suivi." },
      { title: "Logo et identité visuelle", text: "Un logo d’artisan clair, lisible sur le camion, les devis et le site, livré en fichiers prêts à imprimer." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Plombiers, chauffagistes, électriciens", text: "Distinguer l’urgence de la simple demande de devis, et ne plus perdre les appels de dépannage pendant une intervention." },
      { title: "Menuisiers, couvreurs, maçons", text: "Recueillir les informations du projet avant la visite, pour arriver avec les bonnes questions." },
      { title: "Paysagistes et entreprises de rénovation", text: "Gérer les demandes de saison sans y passer ses soirées au téléphone." },
    ],
    included: [
      "Un script d’accueil écrit pour votre métier et vos prestations",
      "Le branchement à votre agenda et à votre numéro existant",
      "Des résumés d’appel clairs, envoyés là où vous les lisez",
      "Des réglages ajustés après les premiers appels réels",
      "Des données d’appel protégées et conservées le temps nécessaire",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et met en place l’agent vocal pour des artisans de Tours, d’Orléans, du Mans et de leurs alentours. Antoine vient vous rencontrer pour préparer l’agent avec vous ; la suite peut se faire par téléphone ou en visio.",
    faq: [
      { q: "Pouvez-vous aussi créer le logo de mon entreprise ?", a: "Oui : un logo lisible sur le camion, les devis, les cartes de visite et le site, livré en fichiers prêts à imprimer. L’impression et le marquage ne sont pas assurés." },
      { q: "Mes clients sauront-ils qu’ils parlent à une IA ?", a: "Oui, l’agent se présente comme l’assistant de votre entreprise. Il est là pour ne pas laisser un appel sans réponse, et vous restez joignable pour les cas qui le demandent." },
      { q: "Faut-il changer de numéro ?", a: "Non. Les appels que vous ne prenez pas sont renvoyés vers l’agent, depuis votre numéro actuel." },
      { q: "Que se passe-t-il en cas d’urgence ?", a: "Les règles sont fixées avec vous : l’agent peut vous transmettre immédiatement un appel urgent ou vous prévenir par message." },
      { q: "Combien ça coûte ?", a: "Cela dépend du volume d’appels et des branchements souhaités. Vous recevez un devis détaillé et gratuit après un premier échange." },
    ],
    demo: { href: "/#demo-telephone", label: "Écouter la démo" },
  },
  {
    slug: "site-internet-restaurant-tours",
    name: "Site internet pour restaurant",
    title: "Site internet pour restaurant à Tours, Orléans, Le Mans",
    description:
      "Site internet pour restaurants, bars et traiteurs à Tours, Orléans et Le Mans : carte à jour, réservation, horaires, avis Google et agent vocal au téléphone.",
    keywords: ["site internet restaurant Tours", "création site restaurant Orléans", "site restaurant Le Mans", "réservation en ligne restaurant", "agent vocal restaurant", "site web bar traiteur"],
    h1: ["Site internet pour restaurant", "à Tours, Orléans et Le Mans"],
    headings: {
      offers: "Ce que le site fait pour votre restaurant.",
      forWhom: "Pour quels établissements.",
      steps: "Comment nous le réalisons.",
      included: "Ce que comprend chaque site.",
      local: "Pour les restaurants de Tours, d’Orléans, du Mans et des alentours.",
      faq: "Questions fréquentes des restaurateurs.",
    },
    intro:
      "Vos clients regardent votre carte, vos horaires et vos photos sur leur téléphone avant de venir. Le site de votre restaurant doit leur donner ces informations en un instant, à jour, et leur permettre de réserver sans avoir à appeler pendant le coup de feu.",
    serviceType: "Création de site internet pour restaurant",
    areaServed: CITIES,
    offers: [
      { title: "La carte toujours à jour", text: "Plats, prix, menu du jour et allergènes, modifiables simplement, lisibles sur téléphone." },
      { title: "La réservation", text: "Réservation en ligne reliée à votre outil, ou demande transmise directement à l’équipe." },
      { title: "Les appels pendant le service", text: "Un agent vocal répond aux questions courantes et prend les réservations quand personne ne peut décrocher." },
      { title: "La visibilité sur Google", text: "Site relié à votre fiche Google, horaires cohérents partout, informations structurées pour la recherche locale." },
      { title: "Logo et identité visuelle", text: "Logo, couleurs et carte au même style que le restaurant, sur le site, la fiche Google et les fichiers prêts à imprimer." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Restaurants et brasseries", text: "Remplir les services en semaine et répondre aux demandes de groupes sans y passer l’après-midi." },
      { title: "Bars et caves", text: "Faire connaître les soirées, les événements et la carte du moment." },
      { title: "Traiteurs", text: "Présenter les formules et recevoir des demandes de devis complètes pour les événements." },
    ],
    included: [
      "Un design à l’image de votre établissement, sans modèle recyclé",
      "Un affichage pensé d’abord pour le téléphone",
      "Des photos optimisées pour un chargement rapide",
      "Les informations pratiques bien visibles : adresse, horaires, accès, contact",
      "Le lien avec votre fiche Google et vos réseaux",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et réalise des sites pour des restaurants de Tours, d’Orléans, du Mans et des communes voisines. Antoine passe vous voir au restaurant pour préparer le site et vous en montrer la prise en main.",
    faq: [
      { q: "Pouvez-vous créer le logo et l’identité du restaurant ?", a: "Oui : logo, couleurs, typographies et mise en page de la carte, livrés en fichiers prêts à imprimer et repris sur le site. L’impression n’est pas assurée." },
      { q: "Pourrai-je modifier la carte moi-même ?", a: "Oui, un espace simple permet de changer plats, prix et menu du jour depuis votre téléphone." },
      { q: "Faut-il un système de réservation payant ?", a: "Pas forcément. Nous pouvons relier le site à l’outil que vous utilisez déjà, ou prévoir une demande de réservation transmise à l’équipe." },
      { q: "Le site aide-t-il à apparaître sur Google Maps ?", a: "C’est la fiche Google Business Profile qui apparaît sur la carte. Le site la renforce : mêmes informations partout, contenus clairs, liens entre les deux." },
      { q: "Combien coûte un site de restaurant ?", a: "Cela dépend des fonctions souhaitées. Vous recevez un devis détaillé et gratuit après un premier échange." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  {
    slug: "ia-professions-liberales-tours",
    name: "IA pour cabinets et professions libérales",
    title: "IA pour professions libérales à Tours, Orléans, Le Mans",
    description:
      "Agent vocal, prise de rendez-vous, tri des e-mails, préparation des documents : l’IA pour les cabinets de Tours, Orléans et Le Mans, sans perdre la main.",
    keywords: ["IA cabinet comptable Tours", "IA cabinet avocat Orléans", "agent vocal cabinet", "automatisation profession libérale", "prise de rendez-vous automatique cabinet", "intelligence artificielle Le Mans"],
    h1: ["L’IA pour les cabinets", "à Tours, Orléans et Le Mans"],
    headings: {
      offers: "Ce que l’IA prend en charge dans un cabinet.",
      forWhom: "Pour quels cabinets.",
      steps: "Comment nous la mettons en place.",
      included: "Ce que comprend chaque mise en place.",
      local: "Pour les cabinets de Tours, d’Orléans, du Mans et des alentours.",
      faq: "Questions fréquentes des cabinets.",
    },
    intro:
      "Dans un cabinet, une grande partie de la journée part dans le téléphone, les rendez-vous, les relances de pièces et les e-mails. L’intelligence artificielle peut prendre en charge ces tâches répétitives, tandis que les décisions et le conseil restent entre vos mains.",
    serviceType: "Intégration de l’intelligence artificielle pour cabinets",
    areaServed: CITIES,
    offers: [
      { title: "Accueil téléphonique", text: "Un agent vocal répond, oriente et prend les rendez-vous selon vos règles, et vous transmet un résumé." },
      { title: "Prise de rendez-vous", text: "Créneaux proposés en ligne ou au téléphone, rappels envoyés, moins de rendez-vous oubliés." },
      { title: "Tri des e-mails et des pièces", text: "Les messages classés, les pièces manquantes repérées et relancées, les demandes urgentes mises en avant." },
      { title: "Préparation de documents", text: "Brouillons de courriers, comptes rendus et synthèses préparés pour relecture, jamais envoyés sans vous." },
      { title: "Logo et identité visuelle", text: "Un logo et une identité visuelle sobres pour le cabinet : plaque, documents, site et signature d’e-mail cohérents." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Cabinets d’expertise comptable", text: "Relancer les pièces, répondre aux questions courantes et dégager du temps en période fiscale." },
      { title: "Cabinets d’avocats", text: "Filtrer les premiers appels, recueillir les informations utiles avant le rendez-vous et préparer les courriers types." },
      { title: "Agences et cabinets de conseil", text: "Moins d’administratif, des suivis clients plus réguliers et des comptes rendus prêts plus vite." },
    ],
    included: [
      "Un repérage des tâches qui prennent le plus de temps au cabinet",
      "Des règles fixées avec vous : ce que l’IA fait seule, ce qu’elle vous soumet",
      "Le branchement à vos outils existants (agenda, messagerie, logiciel métier quand c’est possible)",
      "Une attention particulière à la confidentialité et à la conformité RGPD",
      "Une prise en main simple pour toute l’équipe",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et accompagne des cabinets de Tours, d’Orléans, du Mans et des villes voisines. Antoine vient vous rencontrer au cabinet ; la suite peut se faire par téléphone ou en visio.",
    faq: [
      { q: "Pouvez-vous créer le logo et l’identité visuelle du cabinet ?", a: "Oui : un logo et une charte sobres, déclinés sur le site, les documents, la plaque et la signature d’e-mail, livrés en fichiers prêts à imprimer." },
      { q: "Nos données restent-elles confidentielles ?", a: "La confidentialité est un préalable : accès limités, données hébergées en Europe quand c’est possible, et aucune information transmise sans nécessité. Nous fixons ensemble ce que l’IA peut lire et ce qu’elle ne doit pas voir." },
      { q: "L’IA peut-elle envoyer des documents à nos clients ?", a: "Seulement si vous le décidez. Par défaut, elle prépare des brouillons que vous relisez et validez." },
      { q: "Faut-il changer nos logiciels ?", a: "Non. Nous partons de vos outils actuels et branchons l’IA dessus quand c’est possible." },
      { q: "Combien coûte la mise en place ?", a: "Cela dépend des tâches choisies et des outils à relier. Vous recevez un devis détaillé et gratuit après un premier échange." },
    ],
    demo: { href: "/#creations", label: "Voir les démos IA" },
  },
  {
    slug: "site-agence-immobiliere-tours",
    name: "Site et IA pour agences immobilières",
    title: "Site et IA pour agence immobilière à Tours, Orléans, Le Mans",
    description:
      "Site d’agence immobilière, mise en avant des biens, demandes d’estimation et agent vocal pour les appels : pour les agences de Tours, Orléans et Le Mans.",
    keywords: ["site agence immobilière Tours", "création site immobilier Orléans", "site agence immobilière Le Mans", "agent vocal agence immobilière", "demande d’estimation en ligne", "IA immobilier"],
    h1: ["Site et IA pour agences immobilières", "à Tours, Orléans et Le Mans"],
    headings: {
      offers: "Ce que nous réalisons pour une agence immobilière.",
      forWhom: "Pour quelles agences.",
      steps: "Comment nous le réalisons.",
      included: "Ce que comprend chaque projet.",
      local: "Pour les agences de Tours, d’Orléans, du Mans et des alentours.",
      faq: "Questions fréquentes des agences immobilières.",
    },
    intro:
      "Les vendeurs comparent les agences en ligne avant de vous appeler, et les acheteurs veulent des réponses tout de suite. Un site qui met vos biens et votre secteur en valeur, des demandes d’estimation bien qualifiées et un agent vocal qui ne laisse aucun appel sans suite font la différence.",
    serviceType: "Site internet et intelligence artificielle pour agence immobilière",
    areaServed: CITIES,
    offers: [
      { title: "Site d’agence", text: "Biens mis en valeur, présentation de l’équipe et du secteur, pensé pour le téléphone." },
      { title: "Demandes d’estimation", text: "Un formulaire qui recueille les bonnes informations sur le bien et arrive directement à l’agent concerné." },
      { title: "Appels et visites", text: "Un agent vocal répond sur les annonces, qualifie l’acheteur et propose des créneaux de visite." },
      { title: "Suivi des contacts", text: "Les demandes rangées et relancées automatiquement, pour ne laisser filer aucun mandat." },
      { title: "Logo et identité visuelle", text: "Logo, charte et modèles d’annonces et de vitrine pour une agence reconnaissable, en ligne comme sur la vitrine." },
    ],
    steps: SHARED_STEPS,
    forWhom: [
      { title: "Agences indépendantes", text: "Une image soignée face aux réseaux nationaux, et des demandes de vendeurs du secteur." },
      { title: "Agences de réseau", text: "Un site local qui complète celui du réseau et met en avant votre connaissance du quartier." },
      { title: "Gestion locative", text: "Les questions courantes des locataires et des propriétaires traitées sans saturer la ligne." },
    ],
    included: [
      "Un design sur mesure, à l’image de votre agence",
      "Un affichage pensé d’abord pour le téléphone",
      "Des pages de secteur utiles aux vendeurs comme aux acheteurs",
      "Le lien avec votre fiche Google et vos annonces existantes quand c’est possible",
      "Des données de contacts protégées",
    ],
    local:
      "Le studio est installé à Fondettes, près de Tours, et travaille avec des agences de Tours, d’Orléans, du Mans et de leurs alentours. Antoine vient vous rencontrer à l’agence ; la suite peut se faire par téléphone ou en visio.",
    faq: [
      { q: "Pouvez-vous créer le logo et l’identité de l’agence ?", a: "Oui : logo, charte graphique, modèles d’annonces et de vitrine, livrés en fichiers prêts à imprimer et repris sur le site. L’impression n’est pas assurée." },
      { q: "Pouvez-vous afficher nos annonces sur le site ?", a: "Oui, dans la plupart des cas en reliant le site à votre logiciel de transaction, pour ne pas saisir deux fois les biens." },
      { q: "L’agent vocal peut-il fixer des visites ?", a: "Oui, selon vos créneaux et vos règles : il qualifie l’acheteur, propose un rendez-vous et vous transmet le résumé." },
      { q: "Le site aide-t-il à obtenir des mandats ?", a: "C’est son rôle : rassurer les vendeurs, montrer votre connaissance du secteur et faciliter la demande d’estimation." },
      { q: "Combien coûte un projet ?", a: "Cela dépend des fonctions et des branchements. Vous recevez un devis détaillé et gratuit après un premier échange." },
    ],
    demo: { href: "/#creations", label: "Voir les démos" },
  },
  ...communicationPages,
  ...communePages,
];

export const localBySlug = (slug: string) => localPages.find((p) => p.slug === slug);
