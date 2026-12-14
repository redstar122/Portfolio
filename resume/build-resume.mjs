// Builds the resume from resume.json into three formats:
//   resume/resume.html   – styled, single-column, ATS-friendly source
//   resume/Rhedjhie-Calma-Resume.pdf  – printed from the HTML with headless Chrome
//   resume/Rhedjhie-Calma-Resume.docx – editable Word / Google Docs version
// Then copies the PDF and DOCX into public/ so the website can serve them.
//
// Usage:  npm run resume
// Chrome is found automatically on macOS/Windows/Linux; override with CHROME_PATH.

import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, TabStopType,
  BorderStyle, AlignmentType, LevelFormat,
} from 'docx';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, '..');
const r = JSON.parse(readFileSync(path.join(dir, 'resume.json'), 'utf8'));
const BASE = 'Rhedjhie-Calma-Resume';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const contactBits = () => {
  const c = r.contact;
  return [
    c.location && { text: c.location },
    c.phone && { text: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    c.email && { text: c.email, href: `mailto:${c.email}` },
    c.portfolio && { text: c.portfolio, href: `https://${c.portfolio}` },
    c.linkedin && { text: c.linkedin, href: `https://${c.linkedin}` },
    c.github && { text: c.github, href: `https://${c.github}` },
    c.onlinejobs && { text: 'OnlineJobs.ph profile', href: `https://www.${c.onlinejobs}` },
  ].filter(Boolean);
};

/* ---------------- HTML ---------------- */
function html() {
  const contact = contactBits()
    .map((b) => (b.href ? `<a href="${esc(b.href)}">${esc(b.text)}</a>` : `<span class="c">${esc(b.text)}</span>`))
    .join(' <span class="sep">|</span> ');
  const list = (items) => `<ul>${items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
  const interFont = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).href;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(r.name)} – Resume</title>
<style>
@font-face{font-family:"InterR";src:url("${interFont}") format("woff2");font-weight:100 900}
@page{size:A4;margin:10mm 14mm 9mm}
*{box-sizing:border-box}
body{font-family:"InterR",Arial,Helvetica,sans-serif;color:#1d1c1a;font-size:9.1pt;line-height:1.3;margin:0}
a{color:inherit;text-decoration:none}
header{border-bottom:1.4pt solid #1d1c1a;padding-bottom:6pt;margin-bottom:6pt}
h1{font-size:21pt;letter-spacing:-.02em;margin:0;font-weight:700;line-height:1.1}
.title{font-size:10.6pt;font-weight:600;color:#c2410c;margin:2pt 0 5pt}
.contact{font-size:8.5pt;color:#4a4843}.contact a,.contact span.c{white-space:nowrap}
.sep{margin:0 2pt;color:#b4afa4}
h2{font-size:8.6pt;letter-spacing:.14em;text-transform:uppercase;margin:9pt 0 3.5pt;font-weight:700;color:#1d1c1a;border-bottom:.6pt solid #d6d1c6;padding-bottom:2pt}
p{margin:0}
.row{display:flex;justify-content:space-between;gap:12pt;align-items:baseline}
.item{margin-bottom:5pt;break-inside:avoid}
.item b{font-weight:650}
.muted{color:#5d5a53}
.date{white-space:nowrap;color:#4a4843;font-size:8.8pt}
ul{margin:2pt 0 0;padding-left:13pt}
li{margin:1.2pt 0}
.stack{font-size:8.4pt;color:#5d5a53;text-align:right;white-space:nowrap}
.skills div{margin:1.4pt 0;display:grid;grid-template-columns:88pt 1fr}
.skills b{font-weight:650}
.certs .row{margin:1.2pt 0}
</style></head><body>
<header>
  <h1>${esc(r.name)}</h1>
  <div class="title">${esc(r.title)}</div>
  <div class="contact">${contact}</div>
</header>

<h2>Summary</h2>
<p>${esc(r.summary)}</p>

<h2>Experience</h2>
${r.experience.map((e) => `<div class="item">
  <div class="row"><div><b>${esc(e.role)}</b> · ${esc(e.org)}${e.meta ? ` <span class="muted">· ${esc(e.meta)}</span>` : ''}</div><div class="date">${esc(e.dates)}</div></div>
  ${list(e.bullets)}
</div>`).join('')}

<h2>Projects</h2>
${r.projects.map((p) => `<div class="item">
  <div class="row"><div><b>${esc(p.name)}</b> <span class="muted">· ${esc(p.meta)}</span></div><div class="stack">${esc(p.stack)}</div></div>
  ${list(p.bullets)}
</div>`).join('')}

<h2>Education</h2>
${r.education.map((e) => `<div class="item"><div class="row"><div><b>${esc(e.degree)}</b><br><span class="muted">${esc(e.school)}</span></div><div class="date">${esc(e.dates)}</div></div></div>`).join('')}

<h2>Certifications</h2>
<div class="certs">${r.certifications.map((c) => `<div class="row"><div><b>${esc(c.name)}</b> <span class="muted">· ${esc(c.issuer)}</span></div><div class="date">${esc(c.date)}</div></div>`).join('')}</div>

<h2>Skills</h2>
<div class="skills">${r.skills.map((s) => `<div><b>${esc(s.label)}</b>${esc(s.items)}</div>`).join('')}</div>
</body></html>`;
}

/* ---------------- DOCX ---------------- */
function docx() {
  const FONT = 'Calibri';
  const INK = '1D1C1A', MUTED = '5D5A53', ACCENT = 'C2410C';
  const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size ?? 19, bold: o.bold, color: o.color ?? INK });
  const RIGHT = 10466; // A4 width minus margins, in twips
  const heading = (t) => new Paragraph({
    spacing: { before: 200, after: 70 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D6D1C6', space: 2 } },
    children: [run(t.toUpperCase(), { bold: true, size: 17 })],
  });
  const rowPara = (left, right, before = 60) => new Paragraph({
    spacing: { before, after: 10 },
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [...left, ...(right ? [run(`\t${right}`, { color: MUTED, size: 18 })] : [])],
  });
  const bullet = (t) => new Paragraph({ numbering: { reference: 'dots', level: 0 }, spacing: { after: 20 }, children: [run(t)] });

  const contactRuns = [];
  contactBits().forEach((b, i) => {
    if (i) contactRuns.push(run('  |  ', { color: 'B4AFA4', size: 17 }));
    const tr = new TextRun({ text: b.text, font: FONT, size: 17, color: MUTED });
    contactRuns.push(b.href ? new ExternalHyperlink({ link: b.href, children: [tr] }) : tr);
  });

  const children = [
    new Paragraph({ children: [run(r.name, { bold: true, size: 40 })] }),
    new Paragraph({ spacing: { after: 60 }, children: [run(r.title, { bold: true, size: 21, color: ACCENT })] }),
    new Paragraph({
      spacing: { after: 80 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: INK, space: 6 } },
      children: contactRuns,
    }),
    heading('Summary'),
    new Paragraph({ children: [run(r.summary)] }),
    heading('Experience'),
    ...r.experience.flatMap((e) => [
      rowPara([run(e.role, { bold: true }), run(` · ${e.org}`), ...(e.meta ? [run(` · ${e.meta}`, { color: MUTED })] : [])], e.dates),
      ...e.bullets.map(bullet),
    ]),
    heading('Projects'),
    ...r.projects.flatMap((p) => [
      rowPara([run(p.name, { bold: true }), run(` · ${p.meta}`, { color: MUTED })]),
      new Paragraph({ children: [run(p.stack, { color: MUTED, size: 18 })] }),
      ...p.bullets.map(bullet),
    ]),
    heading('Education'),
    ...r.education.flatMap((e) => [
      rowPara([run(e.degree, { bold: true })], e.dates),
      new Paragraph({ children: [run(e.school, { color: MUTED })] }),
    ]),
    heading('Certifications'),
    ...r.certifications.map((c) => rowPara([run(c.name, { bold: true }), run(` · ${c.issuer}`, { color: MUTED })], c.date, 20)),
    heading('Skills'),
    ...r.skills.map((s) => new Paragraph({ spacing: { after: 30 }, children: [run(`${s.label}: `, { bold: true }), run(s.items)] })),
  ];

  return new Document({
    creator: r.name,
    title: `${r.name} – Resume`,
    numbering: { config: [{ reference: 'dots', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] }] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 720, bottom: 680, left: 720, right: 720 } } }, children }],
  });
}

/* ---------------- Chrome ---------------- */
function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].filter(Boolean);
  return candidates.find((p) => existsSync(p));
}

const htmlPath = path.join(dir, 'resume.html');
writeFileSync(htmlPath, html());
console.log('✓ resume/resume.html');

const docxPath = path.join(dir, `${BASE}.docx`);
writeFileSync(docxPath, await Packer.toBuffer(docx()));
console.log(`✓ resume/${BASE}.docx`);

const pdfPath = path.join(dir, `${BASE}.pdf`);
const chrome = findChrome();
if (chrome) {
  execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href], { stdio: 'ignore' });
  console.log(`✓ resume/${BASE}.pdf`);
} else {
  console.warn('! Chrome/Edge not found. Set CHROME_PATH to build the PDF (or open resume.html and Print → Save as PDF).');
}

for (const f of [`${BASE}.pdf`, `${BASE}.docx`]) {
  if (existsSync(path.join(dir, f))) copyFileSync(path.join(dir, f), path.join(root, 'public', f));
}
console.log('✓ copied to public/');
