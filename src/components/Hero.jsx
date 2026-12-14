import { hero, person, links } from '../data/content.js';
import LoopVideo from './LoopVideo.jsx';
import { ArrowDown, Download, Mail } from './Icons.jsx';

const tiles = [
  { slug: 'story-ep1', label: 'AI storytelling', index: '01' },
  { slug: 'ad-podcast', label: 'UGC-style ad', index: '02' },
  { slug: 'edit-rating', label: 'AI + editing', index: '03' },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="display hero__title">
            <span className="sr-only">{person.name}: </span>
            {hero.headline.map((line, i) => (
              <span key={i} className="hero__line" style={{ '--d': `${120 + i * 110}ms` }}>
                {i === 2 ? <>on screen <em>and in code.</em></> : line}
              </span>
            )).flatMap((el, i) => (i ? [' ', el] : [el]))}
          </h1>
          <p className="hero__intro">{hero.intro}</p>
          <div className="hero__cta">
            <a className="btn btn--accent" href="#work">View my work <ArrowDown /></a>
            <a className="btn btn--ghost" href="#contact"><Mail /> Contact me</a>
          </div>
          <dl className="hero__meta">
            <div><dt>Focus</dt><dd>AI content · Video · Web</dd></div>
            <div><dt>Status</dt><dd><span className="dot-live" aria-hidden /><span>{person.availability}</span></dd></div>
            <div><dt>Resume</dt><dd><a href={person.resumePdf} download><Download /> PDF</a> · <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></dd></div>
          </dl>
        </div>

        <div className="hero__sheet" aria-label="Preview of recent work">
          {tiles.map((t, i) => (
            <figure key={t.slug} className={`sheet-tile sheet-tile--${i + 1}`}>
              <LoopVideo
                src={`/media/video/${t.slug}.loop.mp4`}
                poster={`/media/video/${t.slug}.jpg`}
                className="sheet-tile__media"
              />
              <figcaption><span className="mono">{t.index}</span>{t.label}</figcaption>
            </figure>
          ))}
          <figure className="sheet-tile sheet-tile--code">
            <div className="code-card" aria-hidden>
              <div className="code-card__bar"><span /><span /><span /><em>HashTable.js</em></div>
              <pre><code>
<i>{'// barcode → bucket index'}</i>{'\n'}
<b>hash</b>(key) {'{'}{'\n'}
{'  '}<b>const</b> text = String(key);{'\n'}
{'  '}<b>let</b> h = <u>0</u>;{'\n'}
{'  '}<b>for</b> (<b>let</b> i = <u>0</u>; i {'<'} text.length; i++) {'{'}{'\n'}
{'    '}h = (h * <u>31</u> + text.charCodeAt(i)){'\n'}
{'        '}% <b>this</b>.capacity;{'\n'}
{'  }'}{'\n'}
{'  '}<b>return</b> h;{'\n'}
{'}'}
              </code></pre>
            </div>
            <figcaption><span className="mono">04</span>Hand-written data structures</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
