import { certifications, education, experience } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">Experience</Reveal>
          <div className="section-head__row">
            <Reveal as="h2" id="exp-title" className="h-section">Where I’ve <em>worked</em></Reveal>
            <Reveal as="p" className="lede">Paid work is listed here. The software projects above are academic work and are labeled that way.</Reveal>
          </div>
        </div>

        <div className="exp__grid">
          <ol className="timeline">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.role} className="timeline__item" delay={i * 60}>
                <div className="timeline__when mono">{e.dates}</div>
                <div className="timeline__body">
                  <h3>{e.role}</h3>
                  <p className="timeline__org">{e.org} <span>· {e.type}</span></p>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </ol>

          <aside className="exp__side" aria-label="Education and certifications">
            <Reveal className="exp-card">
              <h3 className="exp-card__label mono">Education</h3>
              <p className="exp-card__title">{education.degree}</p>
              <p>{education.major}</p>
              <p className="muted">{education.school}, {education.place}</p>
              <p className="muted mono exp-card__date">{education.dates}</p>
            </Reveal>
            <Reveal className="exp-card" delay={80}>
              <h3 className="exp-card__label mono">Certifications</h3>
              <ul className="certs">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <span className="certs__name">{c.name}</span>
                    <span className="muted">{c.issuer} · {c.date}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
