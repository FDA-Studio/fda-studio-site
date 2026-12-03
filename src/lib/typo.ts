/** Typographie française : espace fine insécable avant ; : ! ? » et après «, pour éviter les retours à la ligne orphelins. */
export const frTypo = (s: string) =>
  s
    .replace(/ ([:;!?»])/g, "\u202F$1")
    .replace(/« /g, "«\u202F")
    // Milliers (« 20 000 ») et unités collées au nombre (« 27 € », « 1,5 % », « 12 mois ») :
    // jamais coupés en fin de ligne, surtout sur téléphone.
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202F")
    .replace(/(\d) (?=(?:€|%|k€|HT|TTC|mois|ans|jours|semaines|heures|minutes|km|Mo|Go)(?![\p{L}\d]))/gu, "$1\u00A0");
