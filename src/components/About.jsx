import { about, person } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__side">
          <Reveal as="p" className="eyebrow">About</Reveal>
          {person.portrait ? (
            <Reveal className="about__portrait"><img src={person.portrait} alt={`Portrait of ${person.name}`} loading="lazy" /></Reveal>
          ) : (
            <Reveal className="about__monogram" aria-hidden>
              <span>R</span><span>C</span>
            </Reveal>
          )}
          <Reveal as="dl" className="about__facts">
            {about.facts.map((f) => (
              <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </Reveal>
        </div>

        <div className="about__body">
          <Reveal as="h2" id="about-title" className="h-section about__lead">
            {about.lead} <em>{about.leadEm}</em>
          </Reveal>
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 60}>{p}</Reveal>
            ))}
          </div>
          <ul className="about__traits">
            {about.traits.map((t, i) => (
              <Reveal as="li" key={t.k} delay={i * 70}>
                <strong>{t.k}</strong>
                <span>{t.v}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
