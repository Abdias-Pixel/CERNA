import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'CERNA — Cameroon Epidemiological Research Network Association',
  description:
    'CERNA relie chercheurs, institutions et décideurs autour d\u2019une épidémiologie rigoureuse au Cameroun — de l\u2019observation de terrain à l\u2019impact mesurable sur les politiques de santé.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
