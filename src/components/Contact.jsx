import { useState } from 'react';
import { person, links, socials } from '../data/content.js';
import Reveal from './Reveal.jsx';
import { ArrowUpRight, Check, Copy, Download, Mail } from './Icons.jsx';

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
const TOPICS = ['AI video / UGC content', 'Video editing', 'Graphic design', 'Web development', 'Job opportunity', 'Something else'];

export default function Contact() {
  const [status, setStatus] = useState({ type: 'idle', msg: '' });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('company')) return; // spam honeypot
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const topic = String(data.get('topic') || '');
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', msg: 'Please fill in your name, email and message.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', msg: 'That email address doesn’t look right. Please check it.' });
      return;
    }

    if (!ENDPOINT) {
      // No form service configured: open the visitor's email app with everything filled in.
      const subject = `Portfolio inquiry: ${topic}`;
      const body = `${message}\n\n— ${name}\n${email}`;
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ type: 'ok', msg: 'Your email app should open with the message ready to send. If it doesn’t, email me directly at the address on the left.' });
      return;
    }

    setStatus({ type: 'sending', msg: 'Sending…' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ type: 'ok', msg: 'Thanks! Your message was sent. I’ll reply by email.' });
    } catch {
      setStatus({ type: 'error', msg: `Something went wrong sending the form. Please email me at ${person.email}.` });
    }
  };

  return (
    <section id="contact" className="section section--night contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <Reveal as="p" className="eyebrow">Contact</Reveal>
          <Reveal as="h2" id="contact-title" className="h-section contact__title">Have a project <em>in mind?</em></Reveal>
          <Reveal as="p" className="lede">
            Tell me what you’re making. I’m open to part-time and remote work in AI content, video editing, design and web development.
          </Reveal>

          <Reveal className="contact__email">
            <a href={`mailto:${person.email}`} className="contact__email-link"><Mail /> {person.email}</a>
            <button className="contact__copy" onClick={copyEmail} aria-live="polite">
              {copied ? <><Check /> Copied</> : <><Copy /> Copy</>}
            </button>
          </Reveal>

          <Reveal as="ul" className="contact__links">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label} <ArrowUpRight /></a></li>
            ))}
            <li><a href={person.resumePdf} download>Resume (PDF) <Download /></a></li>
          </Reveal>
        </div>

        <Reveal as="form" className="contact-form" onSubmit={onSubmit} noValidate delay={80} aria-describedby="form-note">
          <div className="field">
            <label htmlFor="cf-name">Your name</label>
            <input id="cf-name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="cf-topic">What is it about?</label>
            <select id="cf-topic" name="topic" defaultValue={TOPICS[0]}>
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows="5" required placeholder="A few lines about the project, timeline and budget." />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="cf-company">Company</label>
            <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="contact-form__foot">
            <button className="btn btn--accent" type="submit" disabled={status.type === 'sending'}>
              {ENDPOINT ? 'Send message' : 'Send via email'} <ArrowUpRight />
            </button>
            <p id="form-note" className="contact-form__note">
              {ENDPOINT ? 'Your message goes straight to my inbox.' : 'Opens your email app with the message filled in.'}
            </p>
          </div>
          <p className={`form-status form-status--${status.type}`} role="status" aria-live="polite">{status.msg}</p>
        </Reveal>
      </div>
      <div className="wrap contact__ojs">
        <a href={links.onlinejobs} target="_blank" rel="noreferrer" className="link-arrow">Hire me through OnlineJobs.ph <ArrowUpRight /></a>
      </div>
    </section>
  );
}
