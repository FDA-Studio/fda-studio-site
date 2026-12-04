import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = { ...pageMeta({ title: "Mentions légales", description: "Mentions légales de FDA Studio, SAS immatriculée au RCS de Tours (SIREN 133 185 223) : éditeur, hébergement et propriété intellectuelle.", path: "/mentions-legales/" }) };

export default function MentionsPage() {
  const c = site.company;
  return (
    <LegalPage title="Mentions légales" path="/mentions-legales/">
      <div>
        <h2>Éditeur du site</h2>
        <p>Le site fdastudio.fr est édité par la société {c.name}, {c.form.toLowerCase()} au capital de {c.capital}.</p>
        <ul>
          <li>Siège social : {c.address}</li>
          <li>Immatriculation : {c.rcs} (EUID {c.euid})</li>
          <li>SIRET du siège : {c.siret}</li>
          <li>Numéro D-U-N-S : {c.duns}</li>
          {c.vat && <li>TVA intracommunautaire : {c.vat}</li>}
          <li>Directeur de la publication : {c.director}</li>
          <li>Téléphone : <a className="link-line text-paper" href={`tel:${site.phone.e164}`}>{site.phone.display}</a></li>
          <li>Contact : <a className="link-line text-paper" href={`mailto:${site.email}`}>{site.email}</a></li>
        </ul>
      </div>
      <div>
        <h2>Hébergement</h2>
        <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. vercel.com</p>
        <p>Le nom de domaine fdastudio.fr est enregistré auprès d’IONOS SARL, 7 place de la Gare, 57200 Sarreguemines, France.</p>
      </div>
      <div>
        <h2>Propriété intellectuelle</h2>
        <p>L’ensemble des contenus de ce site (textes, visuels, code, logos et sons) est la propriété de la société {c.name}, sauf mention contraire. Toute reproduction ou réutilisation sans autorisation écrite est interdite.</p>
        <p>Les visuels du jeu Door Knight proviennent du site officiel doorknight.games.</p>
      </div>
      <div>
        <h2>Responsabilité</h2>
        <p>Les démonstrations interactives du site (agent IA, tableau de bord, application terrain) sont des concepts : les données affichées sont fictives et aucune information saisie n’y est transmise.</p>
      </div>
    </LegalPage>
  );
}
