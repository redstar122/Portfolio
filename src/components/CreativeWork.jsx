import { useMemo, useState } from 'react';
import { creativeCategories, creativeWork, publishedWork } from '../data/content.js';
import Reveal from './Reveal.jsx';
import LoopVideo from './LoopVideo.jsx';
import Lightbox from './Lightbox.jsx';
import { ArrowUpRight, Play } from './Icons.jsx';

const INITIAL = 12;

export default function CreativeWork({ filter, setFilter }) {
  const [openIndex, setOpenIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [hovered, setHovered] = useState(null);

  const items = useMemo(() => {
    if (filter === 'all') {
      // Featured pieces first, then the rest in order.
      return [...creativeWork.filter((w) => w.featured), ...creativeWork.filter((w) => !w.featured)];
    }
    return creativeWork.filter((w) => w.cat === filter);
  }, [filter]);

  const visible = showAll || filter !== 'all' ? items : items.slice(0, INITIAL);
  const counts = useMemo(() => Object.fromEntries(creativeCategories.map((c) => [c.id, c.id === 'all' ? creativeWork.length : creativeWork.filter((w) => w.cat === c.id).length])), []);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">Featured work · Creative</Reveal>
          <div className="section-head__row">
            <Reveal as="h2" id="work-title" className="h-section">Made with AI,<br /><em>finished by hand.</em></Reveal>
            <Reveal as="p" className="lede">
              Client videos, my own character series and design work. Open any piece to watch it with sound.
            </Reveal>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter creative work by category">
          {creativeCategories.map((c) => (
            <button
              key={c.id}
              aria-pressed={filter === c.id}
              className="filter"
              onClick={() => { setFilter(c.id); setShowAll(false); }}
            >
              {c.label}<span className="filter__count mono">{counts[c.id]}</span>
            </button>
          ))}
        </div>

        <ul className={`work-grid work-grid--${filter}`} aria-live="polite">
          {visible.map((w, i) => (
            <li key={w.src} className={`work-card work-card--${w.kind} ${w.cat === 'design' ? 'work-card--design' : ''}`}>
              <button
                className="work-card__btn"
                onClick={() => setOpenIndex(items.indexOf(w))}
                onMouseEnter={() => setHovered(w.src)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(w.src)}
                onBlur={() => setHovered(null)}
                aria-label={`${w.kind === 'video' ? 'Play' : 'View'}: ${w.title}`}
              >
                <div className="work-card__media" style={{ aspectRatio: w.ratio }}>
                  {w.kind === 'video' ? (
                    <>
                      <img src={w.poster} alt="" loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
                      {hovered === w.src && <LoopVideo src={w.loop} poster={w.poster} className="work-card__loop" />}
                      <span className="work-card__play" aria-hidden><Play /></span>
                    </>
                  ) : (
                    <img src={w.src} alt="" loading="lazy" decoding="async" />
                  )}
                </div>
                <div className="work-card__meta">
                  <span className="work-card__title">{w.title}</span>
                  <span className="work-card__note">{w.note}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {filter === 'all' && items.length > INITIAL && (
          <div className="work__more">
            <button className="btn btn--ghost" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${items.length} pieces`}
            </button>
          </div>
        )}

        <div className="published">
          <Reveal className="published__col">
            <h3 className="published__title">Published client work</h3>
            <p className="muted">{publishedWork.intro}</p>
            <ul className="published__links">
              {publishedWork.items.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noreferrer">
                    <span className="mono">{p.platform}</span>{p.label}<ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="published__col published__col--own" delay={80}>
            <h3 className="published__title">{publishedWork.own.title}</h3>
            <p className="muted">{publishedWork.own.body}</p>
            <ul className="published__links">
              {publishedWork.own.items.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noreferrer">{p.label}<ArrowUpRight /></a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox items={items} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
