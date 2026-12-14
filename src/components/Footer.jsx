import { nav, person, socials } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__id">
          <p className="site-footer__name">{person.name}</p>
          <p className="muted">{person.title} · {person.subtitle}</p>
          <p className="muted">{person.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="site-footer__list">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a href={person.resumePdf} download>Resume</a></li>
          </ul>
        </nav>
        <ul className="site-footer__list" aria-label="Social links">
          {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
          <li><a href={`mailto:${person.email}`}>Email</a></li>
        </ul>
      </div>
      <div className="wrap site-footer__base">
        <p>© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
        <p className="muted">Brand names in concept designs belong to their owners. Those pieces are spec work.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
