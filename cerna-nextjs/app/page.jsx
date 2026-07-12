import Link from 'next/link';
import { Eyebrow, CtaBand } from '@/components/Bits';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Eyebrow>Recherche · Preuve · Impact</Eyebrow>
            <h1>
              Faire parler les <em>données</em> pour la santé publique au
              Cameroun.
            </h1>
            <p>
              CERNA relie chercheurs, institutions et décideurs autour d'une
              épidémiologie rigoureuse — de l'observation de terrain à
              l'impact mesurable sur les politiques de santé.
            </p>
            <div className="hero-ctas">
              <Link href="/adhesion" className="btn btn-gold">
                Rejoindre le réseau →
              </Link>
              <Link href="/recherche" className="btn btn-outline">
                Explorer nos recherches
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <span className="num">120+</span>
                <span className="lbl">Chercheurs membres</span>
              </div>
              <div>
                <span className="num">18</span>
                <span className="lbl">Régions couvertes</span>
              </div>
              <div>
                <span className="num">30+</span>
                <span className="lbl">Publications & preprints</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <svg viewBox="0 0 420 440" fill="none">
              <circle cx="210" cy="220" r="4" className="node" style={{ animationDelay: '.2s' }} fill="#F0A93A" />
              <circle cx="140" cy="150" r="4" className="node" style={{ animationDelay: '.4s' }} fill="#1E8449" />
              <circle cx="270" cy="120" r="4" className="node" style={{ animationDelay: '.6s' }} fill="#1E8449" />
              <circle cx="90" cy="260" r="4" className="node" style={{ animationDelay: '.8s' }} fill="#0B2545" />
              <circle cx="330" cy="300" r="4" className="node" style={{ animationDelay: '1s' }} fill="#0B2545" />
              <path
                d="M140,150 L210,220 L270,120 M210,220 L90,260 M210,220 L330,300"
                stroke="#0B2545"
                strokeOpacity="0.25"
                strokeWidth="1.4"
              />
              <path
                className="pulse-path"
                d="M20,340 L110,340 L130,300 L150,380 L170,320 L190,340 L400,340"
                stroke="#F0A93A"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g className="node" style={{ animationDelay: '1.4s' }}>
                <path
                  d="M330,360 C310,380 310,400 330,420 M330,360 C350,380 350,400 330,420"
                  stroke="#1E8449"
                  strokeWidth="2"
                  fill="none"
                />
                <line x1="316" y1="368" x2="344" y2="368" stroke="#1E8449" strokeWidth="1.4" />
                <line x1="313" y1="390" x2="347" y2="390" stroke="#1E8449" strokeWidth="1.4" />
                <line x1="316" y1="412" x2="344" y2="412" stroke="#1E8449" strokeWidth="1.4" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="strip-inner">
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <span>VIH/VHB & fibrose hépatique <span className="sep">·</span></span>
              <span>paludisme <span className="sep">·</span></span>
              <span>santé maternelle & prénatale <span className="sep">·</span></span>
              <span>couverture vaccinale <span className="sep">·</span></span>
              <span>surveillance épidémiologique <span className="sep">·</span></span>
            </span>
          ))}
        </div>
      </div>

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">01</div>
            <Eyebrow>Notre mission</Eyebrow>
          </div>
          <div className="mission-text">
            <p className="lede">
              « CERNA existe pour transformer l'observation de terrain en
              évidence scientifique solide — et l'évidence en décisions qui
              protègent des vies. »
            </p>
            <ul className="mission-list">
              <li>
                <span className="tag">RECHERCHE</span>
                <div>
                  <h4>Produire une science rigoureuse et contextualisée</h4>
                  <p>Études conçues pour la réalité du terrain camerounais.</p>
                </div>
              </li>
              <li>
                <span className="tag">FORMATION</span>
                <div>
                  <h4>Renforcer les compétences des chercheurs émergents</h4>
                  <p>Mentorat, ateliers méthodologiques et accompagnement à la publication.</p>
                </div>
              </li>
              <li>
                <span className="tag">PLAIDOYER</span>
                <div>
                  <h4>Porter la preuve jusqu'aux décideurs</h4>
                  <p>Traduire les résultats en recommandations concrètes.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>02 — Domaines de recherche</Eyebrow>
            <h2>Quatre axes, une même exigence méthodologique.</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="areas-grid">
            <div className="area-card">
              <h4>Maladies infectieuses</h4>
              <p>VIH/VHB, fibrose hépatique, paludisme.</p>
            </div>
            <div className="area-card">
              <h4>Santé maternelle & prénatale</h4>
              <p>Accès aux soins et devenir périnatal.</p>
            </div>
            <div className="area-card">
              <h4>Vaccination & couverture</h4>
              <p>Hésitation vaccinale et stratégies d'amélioration.</p>
            </div>
            <div className="area-card">
              <h4>Surveillance épidémiologique</h4>
              <p>Systèmes de suivi et alerte précoce.</p>
            </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/recherche" className="btn btn-outline">
              Voir tous nos domaines →
            </Link>
          </div>
        </div>
      </section>

      <section className="pubs">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>03 — Publications récentes</Eyebrow>
            <h2>Travaux récents du réseau.</h2>
          </div>
          <div className="pub-list">
            <Link href="/publications" className="pub-row">
              <span className="yr">2026</span>
              <div>
                <h4>Fibrose hépatique chez les patients co-infectés VIH/VHB sous ARV : revue systématique</h4>
                <div className="meta">Revue systématique · en préparation</div>
              </div>
              <span className="arrow">→</span>
            </Link>
            <Link href="/publications" className="pub-row">
              <span className="yr">2025</span>
              <div>
                <h4>Indices APRI et FIB-4 non invasifs dans l'évaluation de la fibrose hépatique</h4>
                <div className="meta">Revue systématique · preprint</div>
              </div>
              <span className="arrow">→</span>
            </Link>
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/publications" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
              Toutes les publications →
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap partners-intro">
          <div className="section-head">
            <Eyebrow>04 — Partenaires & affiliations</Eyebrow>
            <h2>Un réseau construit avec des institutions engagées.</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="partners-row">
            <div className="partner-cell">UNIVERSITÉ DE DSCHANG</div>
            <div className="partner-cell">MINISTÈRE DE LA SANTÉ PUBLIQUE</div>
            <div className="partner-cell">INSTITUTIONS RÉGIONALES</div>
            <div className="partner-cell">PARTENAIRES INTERNATIONAUX</div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Rejoignez un réseau qui transforme la donnée en décision de santé publique."
        text="Que vous soyez chercheur, étudiant ou institution, il y a une place pour vous dans CERNA."
      />
    </>
  );
}
