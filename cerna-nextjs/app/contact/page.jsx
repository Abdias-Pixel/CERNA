import { PageHero, Eyebrow } from '@/components/Bits';
import ContactForm from '@/components/ContactForm';

export const metadata = { title: 'Contact — CERNA' };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Une question, un projet de collaboration ?"
        text="Écrivez-nous — l'équipe CERNA répond sous 3 à 5 jours ouvrés."
      />

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">→</div>
            <Eyebrow>Coordonnées</Eyebrow>
            <ul className="mission-list" style={{ marginTop: 12 }}>
              <li>
                <span className="tag">EMAIL</span>
                <div><h4>contact@cerna-cameroun.org</h4></div>
              </li>
              <li>
                <span className="tag">LIEU</span>
                <div><h4>Yaoundé, Cameroun</h4></div>
              </li>
              <li>
                <span className="tag">RÉSEAU</span>
                <div><h4>LinkedIn — CERNA</h4></div>
              </li>
            </ul>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
