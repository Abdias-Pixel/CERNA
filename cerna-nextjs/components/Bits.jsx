import Link from 'next/link';

export function Eyebrow({ children, center = false }) {
  return <div className={`eyebrow${center ? ' center' : ''}`}>{children}</div>;
}

export function CtaBand({
  eyebrow = 'Prêt à contribuer ?',
  title,
  text,
  ctaLabel = 'Devenir membre aujourd\u2019hui →',
  ctaHref = '/adhesion',
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <Eyebrow center>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link href={ctaHref} className="btn btn-gold">
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
