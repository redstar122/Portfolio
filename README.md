# Rhedjhie S. Calma: Portfolio & Resume

Personal portfolio website and resume for **Rhedjhie S. Calma, Creative Technologist (AI Content & Web Development)**.

- **Website:** Vite + React 19, a single page, no backend. Deploys as static files.
- **Resume:** one data file (`resume/resume.json`) that generates a PDF, an editable Word file and an HTML version.

---

## Folder map

```
Portfolio/
├── index.html               Page title, SEO and social-preview tags
├── src/
│   ├── data/content.js      ★ ALL website text, links and media lists. Edit this to update the site.
│   ├── components/          One file per section (Hero, CreativeWork, Projects, About, …)
│   ├── styles/              base.css (colors, fonts, buttons) + sections.css (layouts)
│   └── App.jsx              Section order
├── public/
│   ├── media/video/         Compressed videos: name.mp4, name.loop.mp4 (6s muted preview), name.jpg (poster)
│   ├── media/design/        Graphic design images (.webp)
│   ├── media/projects/      Project screenshots + PawHealth logo
│   ├── demo/sari-sari/      Built copy of the Sari-Sari POS app (live demo)
│   ├── Rhedjhie-Calma-Resume.pdf / .docx   (copied here by `npm run resume`)
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.jpg, 404.html
├── resume/
│   ├── resume.json          ★ Resume content. Edit, then run `npm run resume`.
│   ├── build-resume.mjs     Generator (HTML → PDF via Chrome, plus DOCX)
│   └── resume.html / .pdf / .docx   Generated outputs
├── docs/                    Audit, positioning, delivery checklist
├── .env                     Site URL + optional contact-form endpoint
└── vercel.json              Hosting settings (caching, security headers)
```

## Run it locally

You need **Node.js 18+** (tested on Node 24).

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.

To test the production build:

```bash
npm run build
```

```bash
npm run preview
```

## Update content

| To change… | Edit |
|---|---|
| Any text, link, project detail, tool or certification | `src/data/content.js` |
| Add a video | Put `name.mp4`, `name.loop.mp4` and `name.jpg` in `public/media/video/`, then add a `v('name', {...})` line in `creativeWork` |
| Add your photo | Save it as `public/media/portrait.jpg` and set `portrait: '/media/portrait.jpg'` in `person` |
| Your role in a team project | Fill in the `role: ''` field of that project (it shows up automatically) |
| Resume | Edit `resume/resume.json`, then run `npm run resume` (needs Google Chrome or Microsoft Edge installed for the PDF) |
| Page title / description | `index.html` |

**Preparing a new video** (optional, keeps the site fast): export from CapCut at 720×1280, or compress with HandBrake ("Fast 720p30" preset). Aim for under ~15 MB per minute.

## Deploy (recommended: Vercel, free Hobby plan)

The `public/media/video` folder is about 250 MB. That's fine for GitHub (every file is under its 100 MB limit) and for Vercel.

1. Create a GitHub repository (for example `portfolio`) and push this folder to it:
   ```bash
   git init && git add . && git commit -m "Portfolio site"
   ```
   ```bash
   git branch -M main && git remote add origin https://github.com/redstar122/portfolio.git && git push -u origin main
   ```
2. Go to **vercel.com → Add New → Project**, import the repository and keep the detected settings (Framework: **Vite**, Build: `npm run build`, Output: `dist`). Click **Deploy**.
3. After the first deploy, copy your real URL (for example `https://rhedjhie-calma.vercel.app`):
   - Put it in `.env` as `VITE_SITE_URL` (it's used for link previews on Facebook, LinkedIn, etc.), or add the same variable in Vercel → Project → Settings → Environment Variables.
   - Add it to `resume/resume.json` → `contact.portfolio` (without `https://`) and run `npm run resume`.
   - Commit and push. Vercel redeploys automatically.
4. Add the URL to your OnlineJobs.ph profile ("Portfolio / Website") and to LinkedIn.

The site is plain static files, so Netlify, Cloudflare Pages or GitHub Pages also work (build command `npm run build`, output folder `dist`).

### Contact form

Out of the box, the form opens the visitor's email app with their message already filled in. No account is needed.

To receive messages directly in your inbox instead:

1. Create a free form at https://formspree.io using rhedjhiecalma33@gmail.com.
2. Copy the endpoint (`https://formspree.io/f/xxxxxxx`) into `.env` as `VITE_CONTACT_ENDPOINT=` (or into Vercel's Environment Variables).
3. Redeploy. The button changes to "Send message", and messages arrive by email.

## Live demo of Sari-Sari POS

`public/demo/sari-sari/` is a production build of https://github.com/redstar122/Sari-sari-Store, served at `/demo/sari-sari/`. To refresh it after changing that project, run the following inside the Sari-sari-Store folder:

```bash
npx vite build --base=/demo/sari-sari/
```

Then replace `public/demo/sari-sari/` with the new `dist/` folder.
