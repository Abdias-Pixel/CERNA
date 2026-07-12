'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Branché ici sur un endpoint API (ex: /api/contact) ou un service email
    // (Resend, SendGrid...) selon votre backend de préférence.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="join-card">
        <h3>Message envoyé</h3>
        <p>Merci, nous revenons vers vous rapidement à {values.email || 'votre adresse'}.</p>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="c-name">Nom</label>
          <input id="c-name" required value={values.name} onChange={update('name')} placeholder="Votre nom" />
        </div>
        <div className="form-row">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" required value={values.email} onChange={update('email')} placeholder="vous@exemple.com" />
        </div>
      </div>
      <div className="form-row">
        <label htmlFor="c-subject">Sujet</label>
        <input id="c-subject" value={values.subject} onChange={update('subject')} placeholder="Objet de votre message" />
      </div>
      <div className="form-row">
        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" rows={5} required value={values.message} onChange={update('message')} placeholder="Votre message..." />
      </div>
      <button type="submit" className="btn btn-gold btn-block">
        Envoyer →
      </button>
    </form>
  );
}
