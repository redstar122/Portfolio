# Delivery notes

**Status:** The site is built and tested locally. **It is not deployed yet.** There is no public URL until you follow the deploy steps in `README.md`.

## What's included

| Deliverable | Location |
|---|---|
| Resume (PDF, one page, ATS-friendly) | `resume/Rhedjhie-Calma-Resume.pdf` |
| Resume (editable Word) | `resume/Rhedjhie-Calma-Resume.docx` |
| Resume (easy to update) | `resume/resume.json` → `npm run resume` regenerates the PDF, DOCX and HTML |
| Website source code | `src/` (React), `public/` (media), `index.html` |
| Run and deploy instructions | `README.md` |
| Research, audit and positioning | `docs/01-audit-and-positioning.md` |

**Recommended hosting:** Vercel (free Hobby plan). It detects Vite automatically, rebuilds whenever you push to GitHub, and serves the large video files from a global CDN. `vercel.json` already sets long caching for media and basic security headers.

## Final checklist

### Content and accuracy
- [x] No invented clients, companies, metrics, view counts, awards or results
- [x] Client work labelled "Remote client (via OnlineJobs.ph)"; no client name used
- [x] Academic projects labelled as academic / team academic projects
- [x] Brand concept designs labelled "Spec concept · not affiliated with the brand", plus a footer note
- [x] Feature claims checked against the code (for example, "on-screen receipt" rather than "printable"; PawHealth owner permissions)
- [x] Every video title checked against the video's actual frames; the AI characters (Kian, Matris, Sitang) are shown as the still images they are
- [x] Test counts verified by running them: Sari-Sari 35/35 unit tests, LabLend 28 Django tests
- [x] Certifications match the Certiport records (Databases, Python, Cybersecurity)
- [x] No photo on the resume; the website uses an "RC" monogram placeholder
- [x] Only real media from your Google Drive and GitHub repos; no stock images

### Functionality (tested in the browser)
- [x] Navigation links and active-section highlight; mobile menu (focus trap, Esc, closes on link)
- [x] Work filters (6 categories, counts correct) and "Show all 32"
- [x] Video viewer: plays with sound, arrow keys move between items, Esc closes, focus returns
- [x] Hover/viewport loop previews; posters only when "reduce motion" is on
- [x] Resume PDF download (header, hero, mobile menu, contact)
- [x] Contact form validation; opens a prefilled email when no form service is configured
- [x] Copy-email button
- [x] All 11 external links open in a new tab; no broken anchor links
- [x] Sari-Sari live demo served at `/demo/sari-sari/`
- [x] No console errors; production build succeeds
- [x] No horizontal scrolling at 375 px; layouts checked at 375, 768 and 1440 px

### Technical
- [x] SEO title and description, canonical URL, Open Graph / Twitter card, JSON-LD Person
- [x] Favicon (SVG + PNG + Apple touch icon), social preview image
- [x] Videos compressed (4K originals → 720p; 23 videos ≈ 250 MB total, the largest 33 MB). Full videos load only when opened; the hover previews average ~220 KB
- [x] Images as WebP, lazy-loaded below the fold
- [x] Skip link, visible focus styles, alt text, labelled form fields, reduced-motion support
- [x] Custom 404 page

## What I still need from you

1. **Your role in the team projects (Sari-Sari POS, LabLend).** For example "Built the MinHeap and the POS screen". Fill in `role` in `src/data/content.js`. Until then the site says "Team academic project" with no individual claim.
2. **Expected graduation year.** The resume currently says "2023 – Present".
3. **A formal photo** (optional). See README → "Update content".
4. **PawHealth screenshots.** I couldn't capture the desktop app's window, so the site shows its logo and role table instead.
5. **The real site URL after deploying.** Update `VITE_SITE_URL` and the `portfolio` field in `resume.json` (see README).
6. **Form service** (optional): a Formspree endpoint, if you want messages sent without the visitor's email app.
7. **Results you can prove** (optional): if you have screenshots of view counts or client feedback, these could be added as verifiable figures. Until then the site makes no performance claims.
8. **Note:** your Instagram reel link is age-restricted for logged-out visitors, so some people will see a sign-in wall. That's why the site links to it rather than embedding it.
