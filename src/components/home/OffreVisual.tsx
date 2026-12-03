import { Logo } from "@/components/brand/Logo";
import { asset } from "@/lib/site";

/**
 * Scènes des cartes d'offres de l'accueil : chacune montre concrètement le métier.
 * Identité : la charte de FDA Studio. Vitrine : le site réalisé pour Alexandra Degans
 * (accord pour apparaître en réalisation). Refonte : avant / après, avec une page du studio.
 * E-commerce, publication et application : maquettes avec données d'exemple.
 * Purement décoratives (aria-hidden) ; légère animation au survol (voir .ov dans globals.css).
 */
export type OffreVisualKind = "identite" | "vitrine" | "ecommerce" | "landing" | "communication" | "applications";

const Bar = ({ url }: { url?: string }) => (
  <div className="ov-browser__bar">
    <i /><i /><i />
    {url ? <span className="ov-browser__url">{url}</span> : <span />}
  </div>
);

export function OffreVisual({ kind }: { kind: OffreVisualKind }) {
  return (
    <div className={`ov ov--${kind}`} aria-hidden>
      {kind === "identite" && (
        <div className="ov-id">
          <div className="ov-id__mark">
            <Logo variant="symbol" decorative className="h-1/2 w-auto text-white" />
          </div>
          <div className="ov-id__side">
            <div className="ov-id__swatches">
              {[
                ["#2F5BFF", "var(--color-accent)"],
                ["#6E4BFF", "var(--color-violet)"],
                ["#F4F4F2", "var(--color-paper)"],
              ].map(([hex, c]) => (
                <span key={hex}>
                  <i style={{ background: c }} />
                  <small>{hex}</small>
                </span>
              ))}
            </div>
            <p className="ov-id__type">
              Aa <small>Inter · 600</small>
            </p>
            <div className="ov-id__card">
              <Logo variant="symbol" decorative className="h-3 w-auto text-[var(--color-ink)]" />
              <span>
                <strong>Antoine</strong>
                <small>FDA Studio</small>
              </span>
            </div>
          </div>
        </div>
      )}

      {kind === "vitrine" && (
        <div className="ov-browser">
          <Bar url="alexandradegans-kinesiologie" />
          <img
            src={asset("/media/realisations/site-kinesiologue-chambery-accueil-realise-par-fda-studio.webp")}
            alt=""
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="ov-shot"
          />
        </div>
      )}

      {kind === "ecommerce" && (
        <div className="ov-browser ov-shop">
          <Bar url="boutique en ligne" />
          <div className="ov-shop__head">
            <strong>Nouveautés</strong>
            <span className="ov-shop__cart">
              Panier <b>2</b>
            </span>
          </div>
          <div className="ov-shop__grid">
            {[
              ["Bougie parfumée", "24 €", "a"],
              ["Tasse en grès", "18 €", "b"],
              ["Carnet lin", "12 €", "c"],
            ].map(([name, price, k]) => (
              <div key={name} className="ov-shop__item">
                <i className={`ov-shop__img ov-shop__img--${k}`} />
                <small>{name}</small>
                <span>{price}</span>
                <em>Ajouter</em>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "landing" && (
        <div className="ov-landing">
          <div className="ov-landing__old">
            <span className="ov-tag">Avant</span>
            <div className="ov-browser ov-browser--old">
              <Bar />
              <div className="ov-old">
                <b /><b /><b />
                <div><i /><i /></div>
              </div>
            </div>
          </div>
          <div className="ov-landing__new">
            <span className="ov-tag ov-tag--new">Après</span>
            <div className="ov-browser">
              <Bar url="fdastudio.fr" />
              <img
                src={asset("/media/realisations/agence-ia-tours-page-fda-studio.webp")}
                alt=""
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="ov-shot"
              />
            </div>
          </div>
        </div>
      )}

      {kind === "communication" && (
        <div className="ov-post">
          <div className="ov-post__head">
            <span className="ov-post__avatar">
              <Logo variant="symbol" decorative className="h-2.5 w-auto text-white" />
            </span>
            <strong>fda_studio_fr</strong>
            <small>···</small>
          </div>
          <div className="ov-post__img">
            <img
              src={asset("/media/realisations/site-kinesiologue-chambery-version-mobile-fda-studio.webp")}
              alt=""
              width={780}
              height={1688}
              loading="lazy"
              decoding="async"
            />
            <span className="ov-post__caption">Nouveau site en ligne</span>
          </div>
          <div className="ov-post__actions">
            <span className="ov-post__heart">♥</span>
            <i className="ov-post__icon ov-post__icon--bubble" />
            <i className="ov-post__icon ov-post__icon--share" />
          </div>
        </div>
      )}

      {kind === "applications" && (
        <div className="ov-apps">
          <div className="ov-phone">
            <div className="ov-phone__notch" />
            <p className="ov-phone__title">Aujourd’hui</p>
            {[
              ["09:00", "Devis cuisine"],
              ["11:30", "Visite chantier"],
              ["15:00", "Appel client"],
            ].map(([h, t]) => (
              <div key={h} className="ov-phone__row">
                <small>{h}</small>
                <span>{t}</span>
              </div>
            ))}
            <span className="ov-phone__fab">+</span>
          </div>
          <div className="ov-apps__notif">
            <i>✓</i>
            <span>
              <strong>Devis signé</strong>
              <small>à l’instant</small>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
