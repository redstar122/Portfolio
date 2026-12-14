import { toolGroups } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Tools() {
  return (
    <section id="tools" className="section section--paper2 tools" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">Tools & technologies</Reveal>
          <div className="section-head__row">
            <Reveal as="h2" id="tools-title" className="h-section">What I <em>work with</em></Reveal>
            <Reveal as="p" className="lede">Only tools I’ve used in real work or projects, with what I use them for. No skill bars.</Reveal>
          </div>
        </div>
        <div className="tools__grid">
          {toolGroups.map((g, i) => (
            <Reveal key={g.title} className="tool-group" delay={i * 60}>
              <div className="tool-group__head">
                <h3>{g.title}</h3>
                <p className="mono">{g.note}</p>
              </div>
              <ul>
                {g.items.map((t) => (
                  <li key={t.name}><span className="tool__name">{t.name}</span><span className="tool__what">{t.what}</span></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
