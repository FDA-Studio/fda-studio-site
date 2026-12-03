/**
 * Petites scènes dessinées en code pour les cartes d'offres de l'accueil : légères (pas d'image
 * à charger), nettes à toutes les tailles, aux couleurs du studio. Au survol de la carte, chaque
 * scène s'anime un peu (voir .ov dans globals.css). Purement décoratives : aria-hidden.
 */
export type OffreVisualKind = "identite" | "vitrine" | "ecommerce" | "landing" | "communication" | "applications";

const Browser = ({ children }: { children: React.ReactNode }) => (
  <div className="ov-browser">
    <div className="ov-browser__bar">
      <i /><i /><i />
      <span />
    </div>
    <div className="ov-browser__body">{children}</div>
  </div>
);

export function OffreVisual({ kind }: { kind: OffreVisualKind }) {
  return (
    <div className={`ov ov--${kind}`} aria-hidden>
      {kind === "identite" && (
        <div className="ov-id">
          <div className="ov-id__mark">
            <span>Aa</span>
          </div>
          <div className="ov-id__side">
            <div className="ov-id__swatches">
              <i style={{ background: "var(--color-accent)" }} />
              <i style={{ background: "var(--color-violet-bright)" }} />
              <i style={{ background: "var(--color-paper)" }} />
              <i style={{ background: "var(--color-raised)" }} />
            </div>
            <div className="ov-lines">
              <b style={{ width: "80%" }} />
              <b style={{ width: "55%" }} />
            </div>
            <div className="ov-id__card">
              <i />
              <b style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      )}

      {kind === "vitrine" && (
        <Browser>
          <div className="ov-hero">
            <b className="ov-hero__title" />
            <b className="ov-hero__sub" />
            <span className="ov-btn" />
          </div>
          <div className="ov-grid3">
            <i /><i /><i />
          </div>
        </Browser>
      )}

      {kind === "ecommerce" && (
        <Browser>
          <div className="ov-shop">
            {[0, 1, 2].map((n) => (
              <div key={n} className="ov-shop__item">
                <i />
                <b />
                <em />
              </div>
            ))}
          </div>
          <div className="ov-cart">
            <span className="ov-cart__icon" />
            <span className="ov-cart__badge">3</span>
          </div>
        </Browser>
      )}

      {kind === "landing" && (
        <div className="ov-landing">
          <div className="ov-landing__old">
            <Browser>
              <div className="ov-lines">
                <b style={{ width: "70%" }} />
                <b style={{ width: "90%" }} />
                <b style={{ width: "50%" }} />
              </div>
            </Browser>
          </div>
          <div className="ov-landing__new">
            <Browser>
              <div className="ov-hero ov-hero--center">
                <b className="ov-hero__title" />
                <b className="ov-hero__sub" />
                <span className="ov-btn" />
              </div>
            </Browser>
          </div>
        </div>
      )}

      {kind === "communication" && (
        <div className="ov-social">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <i key={n} className={`ov-social__post ov-social__post--${n}`} />
          ))}
          <span className="ov-social__like">♥</span>
        </div>
      )}

      {kind === "applications" && (
        <div className="ov-apps">
          <div className="ov-phone">
            <div className="ov-phone__notch" />
            <div className="ov-phone__head" />
            <div className="ov-phone__row"><i /><b /></div>
            <div className="ov-phone__row"><i /><b /></div>
            <div className="ov-phone__row"><i /><b /></div>
            <span className="ov-phone__fab" />
          </div>
          <div className="ov-apps__notif">
            <i />
            <span>
              <b style={{ width: "70%" }} />
              <b style={{ width: "45%" }} />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
