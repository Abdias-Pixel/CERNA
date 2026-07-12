import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';

export const metadata = { title: 'À propos — CERNA' };

const team = [
  { name: 'Direction scientifique', role: 'Conseil d\u2019administration', text: 'Supervise l\u2019orientation scientifique et la gouvernance du réseau.' },
  { name: 'Comité de recherche', role: 'Méthodologie & éthique', text: 'Valide la rigueur méthodologique des études menées sous l\u2019égide de CERNA.' },
  { name: 'Comité formation', role: 'Mentorat & ateliers', text: 'Conçoit les programmes de renforcement de capacités pour les membres.' },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos de CERNA"
        title="Un réseau né du terrain, construit pour la rigueur."
        text="CERNA rassemble des chercheurs, cliniciens et étudiants camerounais autour d'une même conviction : une donnée bien récoltée et bien analysée change des politiques de santé."
      />

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">01</div>
            <Eyebrow>Notre mission</Eyebrow>
          </div>
          <div className="mission-text">
            <p className="lede">
              « Transformer l'observation de terrain en évidence scientifique
              solide — et l'évidence en décisions qui protègent des vies. »
            </p>
            <ul className="mission-list">
              <li>
                <span className="tag">VISION</span>
                <div>
                  <h4>Une épidémiologie africaine, exigeante et utile</h4>
                  <p>Produire une recherche adaptée aux réalités locales, publiable dans des revues indexées internationales.</p>
                </div>
              </li>
              <li>
                <span className="tag">VALEURS</span>
                <div>
                  <h4>Rigueur, transparence, collaboration</h4>
                  <p>Chaque étude respecte les standards méthodologiques et éthiques reconnus internationalement.</p>
                </div>
              </li>
              <li>
                <span className="tag">GOUVERNANCE</span>
                <div>
                  <h4>Une structure associative légère et transparente</h4>
                  <p>Un conseil d'administration et des comités thématiques pilotent les activités du réseau.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>02 — Organisation</Eyebrow>
            <h2>Une gouvernance par comités.</h2>
            <p>Trois instances pilotent les activités du réseau, chacune avec un mandat clair.</p>
          </div>
          <div className="team-grid">
            {team.map((t) => (
              <div className="team-card" key={t.name}>
                <div className="avatar" />
                <h4>{t.name}</h4>
                <div className="role">{t.role}</div>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>03 — Notre histoire</Eyebrow>
            <h2>D'un besoin de terrain à un réseau structuré.</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 720 }}>
            <li>
              <span className="tag">ORIGINE</span>
              <div>
                <h4>Un constat partagé par de jeunes chercheurs</h4>
                <p>Un manque d'espaces de mentorat et de collaboration structurée en épidémiologie au Cameroun.</p>
              </div>
            </li>
            <li>
              <span className="tag">CROISSANCE</span>
              <div>
                <h4>Premiers travaux collaboratifs et preprints</h4>
                <p>Des études conjointes sur la vaccination, le paludisme et la santé prénatale posent les bases du réseau.</p>
              </div>
            </li>
            <li>
              <span className="tag">AUJOURD'HUI</span>
              <div>
                <h4>Un réseau national en expansion</h4>
                <p>CERNA élargit ses partenariats institutionnels et internationaux pour amplifier son impact.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Envie de contribuer à cette histoire ?"
        text="Rejoignez un réseau de chercheurs engagés pour une science utile à la santé publique."
      />
    </>
  );
}
