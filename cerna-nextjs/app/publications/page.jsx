import { PageHero } from '@/components/Bits';
import PublicationsList from '@/components/PublicationsList';

export const metadata = { title: 'Publications — CERNA' };

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Publications & preprints"
        title="Les travaux produits par le réseau."
        text="Revues systématiques, études observationnelles et preprints co-produits par les membres de CERNA."
      />
      <section className="pubs" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <PublicationsList />
        </div>
      </section>
    </>
  );
}
