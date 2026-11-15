import { useRef, useState } from 'react';
import { CONTACT } from '../constants/index.js';
import { buildMailto } from '../lib/mailto.js';
import { validateContact } from '../lib/validateContact.js';

// Pinned copy. The marquee chunk repeats twice inside the aria-hidden
// band so the -50% keyframe loops seamlessly.
const MQ_CHUNK = "Let's build something together ★ Email me ★ ";

/**
 * ContactSection — the closing section. Paper Index identity: a pinned marquee
 * band, one strong headline, a single row of honest actions, then the form card.
 *
 * Form behaviour is unchanged: valid POST to /api/contact (Resend) first; on any
 * network or HTTP failure it hands off to the visitor's mail client via
 * buildMailto. Nothing is stored until the endpoint confirms success. The
 * role="status" note only ever shows the honest outcome.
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
          title: 'Sent. Thank you.',
          sub: "Delivered to my inbox. If you don't hear back, assume it didn't arrive.",
        });
        okRef.current?.focus();
        return;
      }
      throw new Error(`contact endpoint returned ${res.status}`);
    } catch {
      window.location.href = buildMailto(payload);
      setNote({
        title: 'Opening your email app.',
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
        <h2 className="sec-title" id="contactH">Let&apos;s talk about what you&apos;re building.</h2>
        <p className="contact-dek">
          I build Python backends, RAG systems and LangGraph agents, from retrieval and evaluation to the API in front of them. My projects include a multi-repo code retrieval system, a review classifier and a lead-outreach workflow.
        </p>
        <p className="contact-dek">
          I am open to full-time roles and selected projects. Send me a message and tell me a little about what you are working on.
        </p>
        <div className="contact-actions">
          <a className="btn btn-ink" href={`mailto:${CONTACT.email}`}>Email me directly</a>
          <a className="contact-li" href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="contact-li" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="contact-li" href="/resume.pdf" download="Pranav-Lal-Resume.pdf">Download résumé</a>
        </div>
        <p className="contact-meta">
          <span><b>Based in</b> Thrissur, Kerala, India</span>
          <span><b>Open to</b> full-time roles and selected projects</span>
        </p>
      </div>

      <div className="c-grid">
        <form className="c-card c-form" noValidate onSubmit={handleSubmit} aria-label="Send a message">
          <div ref={okRef} className={note ? 'ok show' : 'ok'} role="status" tabIndex={-1}>
            <b>{note ? note.title : ''}</b>
            <div>{note ? note.sub : ''}</div>
          </div>

          <div className="c-row">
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
          </div>
          <div className={fieldClass('message')}>
            <label htmlFor="c-message">What are you working on?</label>
            <textarea id="c-message" name="message" rows={5} placeholder="The problem, the timeline, the stack, roughly." required value={values.message} onChange={handleChange('message')} onBlur={handleBlur('message')} />
            <span className="err" role="alert">{errors.message}</span>
          </div>
          <button className="btn btn-tang" type="submit">Send message</button>
        </form>
      </div>
    </>
  );
}
