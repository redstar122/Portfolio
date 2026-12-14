import { useState } from 'react';
import { projects } from '../data/content.js';
import Reveal from './Reveal.jsx';
import { ArrowUpRight, Github } from './Icons.jsx';

function Links({ p }) {
  return (
    <div className="proj-links">
      {p.demo && (
        <a className="btn btn--accent" href={p.demo} target="_blank" rel="noreferrer">
          Open live demo <ArrowUpRight />
        </a>
      )}
      <a className="btn btn--ghost" href={p.github} target="_blank" rel="noreferrer">
        <Github /> View code on GitHub
      </a>
    </div>
  );
}

function Header({ p, n }) {
  return (
    <div className="proj-head">
      <span className="proj-head__n mono">{n}</span>
      <div>
        <p className="proj-head__kicker mono">{p.kicker}</p>
        <h3 className="proj-head__title" id={`${p.id}-t`}>{p.title}</h3>
        <p className="proj-head__type">{p.type}</p>
      </div>
    </div>
  );
}

function ProblemFeatures({ p }) {
  return (
    <div className="proj-pf">
      <div>
        <h4 className="proj-label">The problem</h4>
        <p>{p.problem}</p>
        {p.role && (<><h4 className="proj-label">My role</h4><p>{p.role}</p></>)}
      </div>
      <div>
        <h4 className="proj-label">What it does</h4>
        <ul className="proj-features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    </div>
  );
}

function Stack({ items }) {
  return (
    <div className="proj-stack">
      <h4 className="proj-label">Built with</h4>
      <div className="tags">{items.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
    </div>
  );
}

/** Browser-framed screenshot viewer with thumbnails. */
function Screens({ shots, label, url }) {
  const [i, setI] = useState(0);
  return (
    <div className="screens">
      <div className="browser">
        <div className="browser__bar" aria-hidden>
          <span /><span /><span />
          <em className="mono">{url}</em>
        </div>
        <img src={shots[i].src} alt={shots[i].alt} loading="lazy" decoding="async" width="1440" height="900" />
      </div>
      <div className="screens__thumbs" role="group" aria-label={`${label} screenshots`}>
        {shots.map((s, idx) => (
          <button key={s.src} aria-pressed={i === idx} aria-label={`Show screenshot: ${s.alt}`} onClick={() => setI(idx)}>
            <img src={s.src} alt="" loading="lazy" decoding="async" width="1440" height="900" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Sari() {
  const p = projects.sari;
  return (
    <article className="proj proj--sari" id={p.id} aria-labelledby={`${p.id}-t`}>
      <Reveal><Header p={p} n="01" /></Reveal>
      <div className="proj-sari__top">
        <Reveal className="proj-sari__intro">
          <p className="proj-summary">{p.summary}</p>
          <dl className="proj-stats">
            {p.stats.map((s) => <div key={s.v}><dt className="mono">{s.k}</dt><dd>{s.v}</dd></div>)}
          </dl>
          <Links p={p} />
        </Reveal>
        <Reveal delay={80}><Screens shots={p.shots} label={p.title} url="sari-sari-pos · live demo" /></Reveal>
      </div>

      <Reveal className="dsa">
        <h4 className="proj-label">Under the hood: three data structures, written from scratch</h4>
        <div className="dsa__grid">
          {p.dsa.map((d) => (
            <div className="dsa__card" key={d.name}>
              <div className="dsa__head"><code>{d.name}</code><span className="dsa__big mono">{d.big}</span></div>
              <p className="dsa__use">{d.use}</p>
              <p className="dsa__how">{d.how}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal><ProblemFeatures p={p} /></Reveal>
      <Reveal><Stack items={p.stack} /></Reveal>
    </article>
  );
}

function LabLend() {
  const p = projects.lablend;
  return (
    <article className="proj proj--lab" id={p.id} aria-labelledby={`${p.id}-t`}>
      <Reveal><Header p={p} n="02" /></Reveal>
      <div className="proj-lab__grid">
        <Reveal className="proj-lab__shots"><Screens shots={p.shots} label={p.title} url="127.0.0.1:8000 · LabLend" /></Reveal>
        <Reveal className="proj-lab__side" delay={80}>
          <p className="proj-summary">{p.summary}</p>
          <div className="api">
            <div className="api__req mono"><span className="api__verb">GET</span>{p.api.request.replace('GET ', '')}</div>
            <pre className="api__res"><code>{p.api.response}</code></pre>
            <ul className="api__codes">
              {p.api.codes.map((c) => (
                <li key={c.code}><span className={`api__code api__code--${c.code[0]}`}>{c.code}</span>{c.text}</li>
              ))}
            </ul>
          </div>
          <dl className="proj-stats proj-stats--row">
            {p.stats.map((s) => <div key={s.v}><dt className="mono">{s.k}</dt><dd>{s.v}</dd></div>)}
          </dl>
          <Links p={p} />
        </Reveal>
      </div>
      <Reveal><ProblemFeatures p={p} /></Reveal>
      <Reveal><Stack items={p.stack} /></Reveal>
    </article>
  );
}

function Paw() {
  const p = projects.pawhealth;
  return (
    <article className="proj proj--paw" id={p.id} aria-labelledby={`${p.id}-t`}>
      <Reveal><Header p={p} n="03" /></Reveal>
      <div className="proj-paw__grid">
        <Reveal className="paw-window">
          <div className="paw-window__bar mono" aria-hidden>PawHealth: Pet Vaccination Tracker</div>
          <div className="paw-window__body">
            <img src={p.logo} alt="PawHealth app logo" loading="lazy" width="320" height="320" />
            <table className="paw-roles">
              <caption className="sr-only">What each role can do</caption>
              <thead><tr><th scope="col">Role</th><th scope="col">Access</th></tr></thead>
              <tbody>
                {p.roles.map((r) => (
                  <tr key={r.role}><th scope="row">{r.role}</th><td>{r.can.join(' · ')}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className="proj-paw__side" delay={80}>
          <p className="proj-summary">{p.summary}</p>
          <ProblemFeatures p={p} />
          <Stack items={p.stack} />
          <Links p={p} />
        </Reveal>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section--paper2 projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">Featured work · Development</Reveal>
          <div className="section-head__row">
            <Reveal as="h2" id="projects-title" className="h-section">Software I’ve <em>built</em></Reveal>
            <Reveal as="p" className="lede">
              Academic projects from my IT degree. Each one is real, working code that you can read on GitHub, and they all come with tests or documentation.
            </Reveal>
          </div>
        </div>
        <Sari />
        <LabLend />
        <Paw />
      </div>
    </section>
  );
}
