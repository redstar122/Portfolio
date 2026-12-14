import { services } from '../data/content.js';
import Reveal from './Reveal.jsx';
import { ArrowRight } from './Icons.jsx';

export default function Services({ onFilter }) {
  return (
    <section id="services" className="section section--night services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">What I do</Reveal>
          <div className="section-head__row">
            <Reveal as="h2" id="services-title" className="h-section">Five ways I can <em>help</em></Reveal>
            <Reveal as="p" className="lede">Each one is backed by real work on this page. Follow the links to see it.</Reveal>
          </div>
        </div>

        <ol className="services__list">
          {services.map((s, i) => (
            <Reveal as="li" key={s.no} className="service" delay={i * 50}>
              <span className="service__no mono">{s.no}</span>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__body">{s.body}</p>
              <div className="service__foot">
                <div className="tags">{s.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                {s.proof.filter ? (
                  <a
                    className="service__proof"
                    href="#work"
                    onClick={() => onFilter?.(s.proof.filter === 'ads' ? 'ads' : s.proof.filter)}
                  >
                    {s.proof.label} <ArrowRight />
                  </a>
                ) : (
                  <a className="service__proof" href={s.proof.href}>{s.proof.label} <ArrowRight /></a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
