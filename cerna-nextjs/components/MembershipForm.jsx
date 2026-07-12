'use client';

import { useState } from 'react';

export default function MembershipForm() {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    name: '',
    email: '',
    affiliation: '',
    status: 'Chercheur / Professionnel',
    interest: '',
  });

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Branché ici sur un endpoint API (ex: /api/adhesion) ou un service
    // tiers (Airtable, Google Sheets) selon votre backend de préférence.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="join-card" style={{ marginTop: 24 }}>
        <h3>Candidature envoyée</h3>
        <p>
          Merci {values.name || ''} — votre demande a bien été reçue. Notre
          équipe revient vers vous sous 5 jours ouvrés à {values.email || 'votre adresse'}.
        </p>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} style={{ marginTop: 24 }}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="name">Nom complet</label>
          <input id="name" required value={values.name} onChange={update('name')} placeholder="Votre nom" />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required value={values.email} onChange={update('email')} placeholder="vous@exemple.com" />
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="affiliation">Institution / affiliation</label>
        <input id="affiliation" value={values.affiliation} onChange={update('affiliation')} placeholder="Université, hôpital, organisation..." />
      </div>

      <div className="form-row">
        <label htmlFor="status">Statut souhaité</label>
        <select id="status" value={values.status} onChange={update('status')}>
          <option>Chercheur / Professionnel</option>
          <option>Étudiant en épidémiologie</option>
          <option>Institution partenaire</option>
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="interest">Domaine d'intérêt</label>
        <textarea id="interest" rows={4} value={values.interest} onChange={update('interest')} placeholder="Décrivez brièvement votre intérêt de recherche..." />
      </div>

      <button type="submit" className="btn btn-gold btn-block">
        Envoyer ma candidature →
      </button>
    </form>
  );
}
