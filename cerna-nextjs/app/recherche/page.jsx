import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';

export const metadata = { title: 'Recherche — CERNA' };

const areas = [
  {
    title: 'Maladies infectieuses',
    text: 'VIH/VHB, fibrose hépatique, paludisme — dynamiques de transmission, réponse au traitement et indices non invasifs de sévérité (APRI, FIB-4).',
  },
  {
    title: 'Santé maternelle & prénatale',
    text: "Accès aux soins, qualité du suivi prénatal, facteurs de risque et devenir périnatal en contexte à ressources limitées.",
  },
  {
    title: 'Vaccination & couverture',
    text: "Déterminants de l'hésitation vaccinale, dynamiques communautaires et stratégies d'amélioration de la couverture.",
  },
  {
    title: 'Surveillance épidémiologique',
    text: 'Conception de systèmes de suivi, alerte précoce et analyse descriptive appliquée aux données de terrain.',
  },
];

const methods = [
  { tag: 'CONCEPTION', title: "Études observationnelles et interventionnelles", text: "Protocoles adaptés aux réalités logistiques du terrain camerounais, sans compromis méthodologique." },
  { tag: 'ANALYSE', title: 'Analyse statistique reproductible', text: 'R, SPSS et outils descriptifs, avec code documenté et partagé entre membres.' },
  { tag: 'DIFFUSION', title: 'Publication et plaidoyer', text: 'Accompagnement vers des revues indexées PubMed et Research4Life, puis traduction en recommandations pour les décideurs.' },
];

export default function RecherchePage() {
  return (
    <>
      <PageHero
        eyebrow="Nos axes de recherche"
        title="Quatre domaines, une même exigence méthodologique."
        text="Les travaux de CERNA couvrent des priorités de santé publique concrètes pour le Cameroun, de la conception de l'étude jusqu'à la publication."
      />

      <section>
        <div className="wrap">
          <div className="areas-grid">
            {areas.map((a) => (
              <div className="area-card" key={a.title}>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Notre méthode</Eyebrow>
            <h2>De l'observation de terrain à la recommandation politique.</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 760 }}>
            {methods.map((m) => (
              <li key={m.tag}>
                <span className="tag">{m.tag}</span>
                <div>
                  <h4>{m.title}</h4>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Vous menez une étude qui pourrait s'appuyer sur notre réseau ?"
        text="Chercheurs, étudiants et institutions peuvent proposer une collaboration ou rejoindre un projet en cours."
        ctaLabel="Proposer une collaboration →"
        ctaHref="/contact"
      />
    </>
  );
}
