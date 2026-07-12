import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="logo-mark">
              <span className="dot" />CERNA
            </div>
            <p>
              Cameroon Epidemiological Research Network Association.
              Recherche · Évidence · Impact.
            </p>
          </div>
          <div className="foot-col">
            <h5>Réseau</h5>
            <Link href="/a-propos">À propos</Link>
            <Link href="/recherche">Recherche</Link>
            <Link href="/adhesion">Adhésion</Link>
          </div>
          <div className="foot-col">
            <h5>Ressources</h5>
            <Link href="/publications">Publications</Link>
            <Link href="/partenaires">Partenaires</Link>
            <Link href="/contact">Actualités</Link>
          </div>
          <div className="foot-col">
            <h5>Contact</h5>
            <a href="mailto:contact@cerna-cameroun.org">contact@cerna-cameroun.org</a>
            <a href="#">LinkedIn</a>
            <span style={{ display: 'block', fontSize: 14, color: 'var(--slate)' }}>
              Yaoundé, Cameroun
            </span>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 CERNA. Tous droits réservés.</span>
          <span>Recherche · Évidence · Impact</span>
        </div>
      </div>
    </footer>
  );
}
