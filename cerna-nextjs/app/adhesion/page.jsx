import { PageHero, Eyebrow } from '@/components/Bits';
import MembershipForm from '@/components/MembershipForm';

export const metadata = { title: 'Adhésion — CERNA' };

const benefits = [
  { title: 'Mentorat méthodologique', text: "Accompagnement sur la conception d'étude, l'analyse statistique et la rédaction scientifique." },
  { title: 'Co-publication', text: 'Opportunités de co-auteur sur des travaux collaboratifs multi-régionaux.' },
  { title: 'Formations & ateliers', text: "Sessions régulières sur R, l'analyse de données et la rédaction pour revues indexées." },
  { title: 'Réseau institutionnel', text: 'Accès aux partenariats avec universités, ministères et organisations internationales.' },
];

export default function AdhesionPage() {
  return (
    <>
      <PageHero
        eyebrow="Devenir membre"
        title="Un réseau, pas un annuaire."
        text="Trois statuts, une même communauté. La candidature prend moins de 5 minutes."
      />

      <section>
        <div className="wrap join-grid">
          <div>
            <Eyebrow>Pourquoi nous rejoindre</Eyebrow>
            <div className="benefits" style={{ marginTop: 24 }}>
              {benefits.map((b, i) => (
                <div className="benefit" key={b.title}>
                  <span className="idx">{i + 1}</span>
                  <div>
                    <h4>{b.title}</h4>
                    <p>{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="join-card">
            <h3>Statuts de membre</h3>
            <div className="join-tiers">
              <div className="join-tier"><span>Chercheur / Professionnel</span><b>Gratuit</b></div>
              <div className="join-tier"><span>Étudiant en épidémiologie</span><b>Gratuit</b></div>
              <div className="join-tier"><span>Institution partenaire</span><b>Sur dossier</b></div>
            </div>
            <p>Remplissez le formulaire ci-dessous — notre équipe revient vers vous sous 5 jours ouvrés.</p>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap" style={{ maxWidth: 640 }}>
          <div className="section-head">
            <Eyebrow>Formulaire de candidature</Eyebrow>
            <h2>Rejoindre CERNA</h2>
          </div>
          <MembershipForm />
        </div>
      </section>
    </>
  );
}
