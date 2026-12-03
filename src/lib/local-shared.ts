import type { Service } from "./services";

/** Étapes communes aux pages locales (villes et communes). */
export const SHARED_STEPS: Service["steps"] = [
  { title: "Échange", text: "Un premier rendez-vous chez vous, par téléphone ou en visio, pour comprendre votre activité, vos clients et ce qui vous fait perdre du temps." },
  { title: "Proposition", text: "Un devis détaillé et gratuit, avec ce qui sera fait, comment et dans quel ordre." },
  { title: "Réalisation", text: "Maquettes validées avant le développement, puis construction et tests sur mobile, tablette et ordinateur." },
  { title: "Mise en service", text: "Branchement de vos outils, réglages, vérifications, et une prise en main simple pour vous et votre équipe." },
  { title: "Suivi", text: "Ajustements, évolutions et améliorations au fil du temps, avec un interlocuteur unique." },
];
