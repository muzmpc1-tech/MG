'use client';

import { useState } from 'react';
import Reveal from '../Reveal';
import { site } from '@/data/site';
import { categories } from '@/data/projects';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (site.formspreeId) {
      setStatus('sending');
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        form.reset();
      } catch {
        setStatus('error');
      }
      return;
    }

    // No form service configured: open the visitor's email app with the message filled in.
    const subject = `Project enquiry${data.type ? ` — ${data.type}` : ''}${data.company ? ` (${data.company})` : ''}`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || '-'}\nProject type: ${data.type || '-'}\n\n${data.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
  };

  const whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` : null;

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="contact__title display">
              Let&apos;s build something <em>real.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              Planning an exhibition stand, a retail or commercial interior, an event or a brand activation? I&apos;d
              love to hear about it — whether you need a concept, 3D visuals, production drawings or a partner to see it
              through to installation.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="contact__list">
              <li>
                <span>Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/muazzamdesigner
                </a>
              </li>
              <li>
                <span>WhatsApp</span>
                {whatsappHref ? (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp
                  </a>
                ) : (
                  <em className="muted">Available on request</em>
                )}
              </li>
              <li>
                <span>Location</span>
                <p>{site.location}</p>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="contact__form-wrap">
          {status === 'sent' ? (
            <div className="form-success" role="status">
              <span className="display">Thank you.</span>
              <p>
                {site.formspreeId
                  ? 'Your message has been sent. I’ll get back to you shortly.'
                  : 'Your email app should now be open with your message ready to send.'}
              </p>
              <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <div className="form__row">
                <label className="field">
                  <span>Your name *</span>
                  <input name="name" required autoComplete="name" />
                </label>
                <label className="field">
                  <span>Email *</span>
                  <input name="email" type="email" required autoComplete="email" />
                </label>
              </div>
              <div className="form__row">
                <label className="field">
                  <span>Company</span>
                  <input name="company" autoComplete="organization" />
                </label>
                <label className="field">
                  <span>Project type</span>
                  <select name="type" defaultValue="">
                    <option value="" disabled>
                      Select…
                    </option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.label}>
                        {c.label}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>
              <label className="field">
                <span>Tell me about your project *</span>
                <textarea name="message" rows={5} required />
              </label>
              <button type="submit" className="btn btn--gold btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'} <span aria-hidden="true">→</span>
              </button>
              {status === 'error' && (
                <p className="form__error" role="alert">
                  Something went wrong. Please email me directly at {site.email}.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
