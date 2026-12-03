import { services } from "./services";
import { site } from "./site";

/** Première lettre en minuscule, sauf pour un sigle (« CRM sur mesure » reste tel quel). */
const lowerFirst = (s: string) => (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

/** « a, b et c » */
const frList = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}`);

const c = site.company;
const contact = site.phone.display ? `par e-mail à ${site.email} ou par téléphone au ${site.phone.display}` : `par e-mail à ${site.email}`;

/**
 * Questions fréquentes sur le studio lui-même : celles qu'on pose à un moteur de recherche ou à un
 * assistant IA sur une entreprise (qui, quoi, où, depuis quand). Affichées sur /a-propos/ avec leurs
 * données structurées FAQPage, et reprises dans /llms-full.txt. Faits vérifiables uniquement :
 * aucun prix, aucun délai, aucun client.
 */
export const aboutFaq: { q: string; a: string }[] = [
  {
    q: "Qu’est-ce que FDA Studio ?",
    a: "FDA Studio est une agence web et IA basée à Fondettes, près de Tours (Indre-et-Loire). Le studio conçoit et développe des sites internet, des applications web et mobiles, des CRM sur mesure et des solutions d’intelligence artificielle (agents vocaux, assistants écrits, automatisations) pour les TPE, PME et porteurs de projet. Il accompagne aussi le référencement naturel et la sécurité des sites.",
  },
  {
    q: "Quels services propose FDA Studio ?",
    a: `Le studio propose ${frList(services.map((s) => lowerFirst(s.name)))}. Il développe aussi ses propres produits, dont le jeu mobile Door Knight.`,
  },
  {
    q: "Où se trouve FDA Studio ?",
    a: `Le studio est installé à ${c.address.replace(/, France$/, "")}, près de Tours. Le studio ne reçoit pas de public : Antoine vient chez vous dans tout le Centre-Val de Loire et la Sarthe, et travaille par téléphone ou en visio avec les entreprises du reste de la France.`,
  },
  {
    q: "Dans quelles villes FDA Studio intervient-il ?",
    a: "Chez vous dans tout le Centre-Val de Loire (Tours, Orléans, Blois…) et dans la Sarthe (Le Mans), et partout en France à distance.",
  },
  {
    q: "Qui a fondé FDA Studio ?",
    a: `${site.author.name}, qui dirige le studio depuis sa création en ${site.founded}. FDA Studio est une société par actions simplifiée (${c.rcs}).`,
  },
  {
    q: "FDA Studio a-t-il un lien avec la FDA américaine ?",
    a: `Non. ${site.disambiguation}`,
  },
  {
    q: "Comment demander un devis à FDA Studio ?",
    a: `Décrivez votre projet en quelques lignes dans le formulaire de contact du site, ${contact}. Le studio revient vers vous avec une première proposition ; le devis est gratuit.`,
  },
];
