'use client';

import { useState } from 'react';

const TOPICS = ['Tout', 'VIH/VHB', 'Paludisme', 'Vaccination', 'Santé prénatale'];

const PUBLICATIONS = [
  {
    year: '2026',
    title: "Fibrose hépatique chez les patients co-infectés VIH/VHB sous ARV : revue systématique",
    meta: 'Revue systématique · en préparation pour soumission',
    topic: 'VIH/VHB',
  },
  {
    year: '2025',
    title: 'Indices APRI et FIB-4 non invasifs dans l\u2019évaluation de la fibrose hépatique',
    meta: 'Revue systématique · preprint',
    topic: 'VIH/VHB',
  },
  {
    year: '2025',
    title: "Déterminants de l'hésitation vaccinale en contexte communautaire",
    meta: 'Étude observationnelle · preprint',
    topic: 'Vaccination',
  },
  {
    year: '2024',
    title: 'Facteurs associés à la qualité du suivi prénatal',
    meta: 'Étude transversale · preprint',
    topic: 'Santé prénatale',
  },
  {
    year: '2024',
    title: 'Dynamiques de transmission du paludisme en zone rurale',
    meta: 'Étude observationnelle · preprint',
    topic: 'Paludisme',
  },
];

export default function PublicationsList() {
  const [active, setActive] = useState('Tout');

  const filtered =
    active === 'Tout'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.topic === active);

  return (
    <>
      <div className="pub-filter">
        {TOPICS.map((t) => (
          <span
            key={t}
            className={active === t ? 'on' : ''}
            onClick={() => setActive(t)}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="pub-list">
        {filtered.map((p) => (
          <a href="#" className="pub-row" key={p.title}>
            <span className="yr">{p.year}</span>
            <div>
              <h4>{p.title}</h4>
              <div className="meta">{p.meta}</div>
            </div>
            <span className="arrow">→</span>
          </a>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: 'rgba(255,255,255,0.6)', padding: '26px 0' }}>
            Aucune publication pour ce thème pour le moment.
          </p>
        )}
      </div>
    </>
  );
}
