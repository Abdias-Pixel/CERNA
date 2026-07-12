import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';

export const metadata = { title: 'Partenaires — CERNA' };

const tiers = [
  { tag: 'ACADÉMIQUE', title: 'Universités & centres de recherche', text: 'Co-supervision d\u2019étudiants, accès aux données de terrain, projets de recherche conjoints.' },
  { tag: 'INSTITUTIONNEL', title: 'Ministères & agences de santé publique', text: 'Traduction des résultats de recherche en recommandations et outils de décision.' },
  { tag: 'INTERNATIONAL', title: 'Organisations et bailleurs', text: 'Financement de projets, renforcement de capacités, visibilité internationale des travaux.' },
];

export default function PartenairesPage() {
  return (
    <>
      <PageHero
        eyebrow="Partenariats"
        title="Construire l'impact avec des institutions engagées."
        text="CERNA collabore avec des universités, des institutions publiques et des organisations internationales pour élargir la portée de ses recherches."
      />

      <section>
        <div className="wrap">
          <div className="partners-row">
            <div className="partner-cell">UNIVERSITÉ DE DSCHANG</div>
            <div className="partner-cell">MINISTÈRE DE LA SANTÉ PUBLIQUE</div>
            <div className="partner-cell">INSTITUTIONS RÉGIONALES</div>
            <div className="partner-cell">PARTENAIRES INTERNATIONAUX</div>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Types de partenariat</Eyebrow>
            <h2>Trois façons de collaborer avec CERNA.</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 760 }}>
            {tiers.map((t) => (
              <li key={t.tag}>
                <span className="tag">{t.tag}</span>
                <div>
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Envisagez-vous un partenariat avec CERNA ?"
        text="Contactez-nous pour discuter d'une collaboration institutionnelle ou d'un projet financé."
        ctaLabel="Nous contacter →"
        ctaHref="/contact"
      />
    </>
  );
}
