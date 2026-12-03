import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

const offres = [
  { title: "Identité visuelle et logo", text: "Un logo, des couleurs et des typographies qui vous ressemblent, déclinés sur le site, les réseaux et les supports imprimés.", href: "/identite-visuelle-logo-tours/" },
  { title: "Site vitrine", text: "Présenter votre entreprise, vos services et vos réalisations, avec un formulaire de contact qui fonctionne.", href: "/creation-site-internet-tours/" },
  { title: "Site e-commerce", text: "Vendre en ligne avec un catalogue, un paiement sécurisé et une gestion des commandes simple.", href: "/creation-site-internet-tours/" },
  { title: "Landing page et refonte", text: "Une page pour une offre ou une campagne, ou un site existant modernisé sans perdre son référencement.", href: "/creation-site-internet-tours/" },
  { title: "Communication et réseaux sociaux", text: "Des visuels et des contenus cohérents avec votre image, pour vos réseaux, vos campagnes et vos documents.", href: "/agence-communication-tours/" },
  { title: "Applications mobiles et web", text: "Des applications pour vos clients ou vos équipes, sur iPhone, Android et navigateur.", href: "/developpement-application-tours/" },
];

/** Juste après le film : ce que le studio crée d'abord, l'image et le site, avec un lien vers chaque métier. */
export function Offres() {
  return (
    <section id="offres" aria-labelledby="offres-title" className="section border-t border-line">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="offres-title" className="section-title md:col-span-7">
            Votre image.
            <br />
            Votre site.
          </h2>
          <p className="text-lg text-soft md:col-span-5">
            Identité visuelle, site vitrine, e‑commerce : tout ce qu’il faut pour être trouvé et choisi, conçu sur mesure par le studio.
          </p>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {offres.map((o, i) => (
            <li key={o.title} className="bg-ink">
              <Link href={o.href} className="offer-card group flex h-full flex-col p-6 md:p-8">
                <span className="tabular text-sm text-accent-bright" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="tile-title mt-4">{o.title}</h3>
                <p className="mt-3 text-soft">{o.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-muted transition-colors group-hover:text-paper">
                  En savoir plus <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
