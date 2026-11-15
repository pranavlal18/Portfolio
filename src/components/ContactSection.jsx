import { useRef, useState } from 'react';
import { CONTACT } from '../constants/index.js';
import { buildMailto } from '../lib/mailto.js';
import { validateContact } from '../lib/validateContact.js';

// Pinned copy (brief). The marquee chunk repeats twice inside the aria-hidden
// band so the -50% keyframe loops seamlessly.
const MQ_CHUNK = "Let's build something together ★ Email me ★ ";

/**
 * ContactSection — the final section. Keeps the existing dual-path contact flow:
 * valid POST to /api/contact (Vercel serverless via Resend); if the endpoint is
 * unreachable or errors, falls back to the visitor's mail client via buildMailto.
 * Nothing is stored until the real operation succeeds — the status box is only
 * shown with an honest note ("Sent — thank you" on 200, or "Opening your email
 * app" on fallback), never with a fabricated success claim.
 *
 * Validation, loading state and focus behaviour are unchanged from Phase 0.
 */
export default function ContactSection() {
  const okRef = useRef(null);
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [note, setNote] = useState(null); // {title, sub}
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  const validateOne = (name, value) =>
    validateContact({ ...values, [name]: value })[name] || '';

  const handleChange = (name) => (e) => {
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) =>
      prev[name] ? { ...prev, [name]: validateOne(name, value) } : prev,
    );
  };

  const handleBlur = (name) => () => {
    setErrors((prev) => ({ ...prev, [name]: validateOne(name, values[name]) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fields = ['name', 'email', 'message'];
    const found = validateContact(values);
    const next = {
      name: found.name || '',
      email: found.email || '',
      message: found.message || '',
    };
    setErrors(next);
    const firstInvalid = fields.find((f) => next[f]);
    if (firstInvalid) {
      e.currentTarget.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setNote({
          title: 'Sent — thank you.',
          sub: "Delivered to my inbox. I reply within 2 days — silence means it didn't reach me.",
        });
        okRef.current?.focus();
        return;
      }
      throw new Error(`contact endpoint returned ${res.status}`);
    } catch {
      window.location.href = buildMailto(payload);
      setNote({
        title: 'Opening your email app — thank you.',
        sub: 'Nothing was stored. Send the draft whenever you are ready.',
      });
      okRef.current?.focus();
    }
  };

  const fieldClass = (name) => (errors[name] ? 'field invalid' : 'field');

  return (
    <>
      <div className="mq" aria-hidden="true">
        <div>{MQ_CHUNK + MQ_CHUNK}</div>
      </div>

      <div className="contact-mast reveal">
        <p className="contact-kicker"><i aria-hidden="true" /> Get in touch</p>
        <h2 className="sec-title" id="contactH">Have an interesting problem to solve?</h2>
        <p className="contact-dek">
          I’m a Python + applied-AI engineer taking on focused work — agents, RAG systems, backend services, review tooling, evaluation harnesses. Reach out with the problem; I’ll reply with how I’d tackle it, what I’d need, and an honest timeline.
        </p>
        <div className="contact-actions">
          <a className="btn btn-ink" href={`mailto:${CONTACT.email}`}>Email me directly ↓</a>
          <a className="contact-li" href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="contact-li" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="contact-li" href="/resume.pdf" download="Pranav-Lal-Resume.pdf">Download résumé ↓</a>
        </div>
        <p className="contact-meta">
          <span><b>Based in</b> Thrissur, Kerala · IST</span>
          <span><b>Replies</b> within 2 days</span>
          <span><b>Open to</b> focused projects, full-time roles</span>
        </p>
      </div>

      <div className="c-grid">
        <form className="c-card c-form" noValidate onSubmit={handleSubmit} aria-label="Send a message">
          <div ref={okRef} className={note ? 'ok show' : 'ok'} role="status" tabIndex={-1}>
            <b>{note ? note.title : ''}</b>
            <div>{note ? note.sub : ''}</div>
          </div>

          <div className={fieldClass('name')}>
            <label htmlFor="c-name">Your name *</label>
            <input id="c-name" name="name" autoComplete="name" placeholder="Jordan Lee" required value={values.name} onChange={handleChange('name')} onBlur={handleBlur('name')} />
            <span className="err" role="alert">{errors.name}</span>
          </div>
          <div className={fieldClass('email')}>
            <label htmlFor="c-email">Work email *</label>
            <input id="c-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required value={values.email} onChange={handleChange('email')} onBlur={handleBlur('email')} />
            <span className="err" role="alert">{errors.email}</span>
          </div>
          <div className={fieldClass('message')}>
            <label htmlFor="c-message">The problem, roughly</label>
            <textarea id="c-message" name="message" rows={5} placeholder="Team, goals, timeline…" required value={values.message} onChange={handleChange('message')} onBlur={handleBlur('message')} />
            <span className="err" role="alert">{errors.message}</span>
          </div>
          <button className="btn btn-tang" type="submit">Send message →</button>
        </form>
      </div>
    </>
  );
}
