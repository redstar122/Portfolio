# Phase 1 & 2: Research Audit and Professional Positioning

Prepared 14 Dec 2026. Everything below comes from the four sources you gave me. Where I am inferring rather than reading, I say so.

---

## 1. What I reviewed

| Source | Access | Notes |
|---|---|---|
| Existing resume (PDF) | ✅ Read fully | One page, built in Canva. Includes a photo, which the new version will leave out as you asked. |
| OnlineJobs.ph profile #4874093 | ✅ Read the public page | Some fields are visible only to logged-in employers. |
| GitHub: Project-Idea-LabLend | ✅ Cloned; read the README, docs and every source file | One commit (6 Dec 2026). |
| GitHub: Sari-sari-Store | ✅ Cloned; read the README, docs, DSA classes and tests | One commit (6 Dec 2026). |
| GitHub: pet-health | ✅ Cloned; read the source | One commit (13 Dec 2026). No README. |
| Google Drive portfolio | ✅ The folder is public. I listed all 53 files in 8 folders and reviewed a preview frame of each | I looked at thumbnails only and haven't played the videos yet. Watching them needs the files downloaded, which is Question 7. |

---

## 2. Facts confirmed by the sources

### Identity and contact
- **Name:** Rhedjhie S. Calma (the resume says "Rhedjhie Calma"; the middle initial comes from your brief).
- **Location:** Pampanga, Philippines.
- **Email on the resume:** Rhedjhiecalma33@gmail.com. **Phone on the resume:** +63 919 355 7792.
- **GitHub:** github.com/redstar122 (shown as "Red Calma" in commits).
- **OnlineJobs.ph:** onlinejobs.ph/jobseekers/info/4874093

### Education
- **University of the Assumption:** BS Information Technology, Major in Web and Mobile Development, 2023 to present.
- The Sari-Sari project README calls it a "BSIT 2nd Year" DSA final project, so you are probably in your 2nd or 3rd year now. **The expected graduation year is missing.**

### Work history
- **Office Assistant, Senior High School internship:** Municipality of Guagua, 2022. Excel record management, formula-based summaries, digital filing, office software support.
- **AI content creation (part-time, remote):**
  - OnlineJobs.ph shows **"Hired Part Time since Jun 10, 2026"** and "Member since March 29, 2026".
  - Your brief says about **8 months**.
  - June to December is about 6 months; March to December is about 9. **Please confirm the start date** (see the questions).
  - The client's name is not shown anywhere, and I have not invented one.

### Certifications (from the resume, not independently verifiable)
- CyberSecurity: Compass Certification, 2025
- Python: Compass Certification, 2026
- Computer Literacy Program: Eastwoods International, 2017

### OnlineJobs.ph profile
- **Headline:** "Creative IT Student & Junior Web Developer | Creating Compelling Visual Content…"
- **Top skills:** Graphic Design, Web Design & Page Layout, Video Editing.
- **Other skills:** Video Content Creation, Infographics, Figma, AI Tools. Each is listed as "less than 6 months".
- **Tests:** English **C1 (Advanced)**, IQ 96.
- **Tools listed:** Nano Banana, Veo 3, Canva, Figma, one hidden tool, CapCut.
- **Languages listed:** HTML, Python, C++, SQL, JavaScript.
- **Portfolio / Website:** "Not specified". Once the new site is live, add its link here.

---

## 3. The GitHub projects, as they actually are

### LabLend: IT Laboratory Equipment Borrowing System
- **What it is:** a Django web app for **one lab custodian**. It replaces paper borrowing logs. Students do not have accounts; the custodian records transactions for them.
- **Stack:** Python, Django 5, SQLite, Django templates, Bootstrap 5, vanilla JavaScript (Fetch API).
- **Testing tools:** Selenium IDE and Postman scenarios, plus **28 automated Django tests**.
- **Main features:**
  - Staff-only login, enforced by a custom `@custodian_required` decorator.
  - Dashboard showing live counts and recent records.
  - Equipment and borrowing CRUD.
  - Equipment status changes automatically on borrow and return.
  - Overdue detection.
  - Live search without page reloads, using Fetch and a JSON API.
  - JSON API at `/api/equipment/` with a status filter, returning proper 401/403/400 responses.
- **Business rules worth highlighting:**
  - Under-repair or already-borrowed items cannot be borrowed.
  - Borrowed items cannot be deleted.
  - The due date cannot be earlier than the borrow date.
- **Security details:** CSRF on all forms, POST-only logout and return, and the secret key read from environment variables.
- **⚠️ It is a group project:** `docs/DOCUMENTATION_NOTES.md` has "TO DO (group)" sections. **Your role is unknown.**
- **Screenshots:** none in the repo. I can run it locally and capture real ones.
- **Live demo:** none. It needs a Python host (for example Render or PythonAnywhere); Vercel won't run it well.

### Sari-Sari Store POS & Inventory System
- **What it is:** a browser-based POS and inventory app for small Filipino neighbourhood stores, built for a **Data Structures & Algorithms final project**.
- **Stack:** React 19, Vite, JavaScript, Tailwind CSS v4, Lucide icons, LocalStorage.
- **The three data structures are hand-written.** The project uses no JavaScript `Map`, `Set` or `Array.sort()`.
  - **HashTable.** Maps a barcode to its product.
    - Polynomial rolling hash with separate chaining (linked-list buckets).
    - Doubles in size and rehashes everything when the load factor passes 0.75.
    - Gives O(1) average barcode lookup.
  - **MinHeap.** Keeps the lowest-stock product on top for low-stock alerts.
    - Array-based complete binary tree.
    - Has a **position map stored in the project's own HashTable**, so `updateKey()` after a sale costs O(log n) instead of O(n).
    - Ties are broken by barcode.
    - Builds the sorted low-stock list with a heap sort.
  - **Stack.** A linked-list stack that powers **Undo** for cart actions (Add, Increase, Decrease, Void, Clear), including Ctrl+Z.
- **Pages:**
  - Dashboard with a 7-day sales chart.
  - POS with barcode entry, cash, change and a receipt.
  - Inventory, Low Stock, Sales History, Categories and Settings.
  - A **DSA Inspector page that visualises the hash buckets, the heap tree and the stack live**. This is a strong portfolio visual.
- **Testing:** 35 unit tests (including 200 random heap updates) and 24 documented functional test cases.
- **⚠️ It looks like a group project:** `DEMO_GUIDE.md` suggests "roles for 3 members". **Your role is unknown.**
- **Live demo:** none yet. **It is a static Vite app, so it can be hosted free on Vercel**, which would make it your strongest live demo.

### PawHealth: Pet Vaccination Tracker (`pet-health`)
- **What it is:** a **Python desktop application built with Tkinter** (not a web app).
- **What it tracks:** pets, vaccination records and vet appointments.
- **Stack:** Python, Tkinter/ttk, Pillow, CSV files for storage, `hashlib` (SHA-256 password hashing).
- **Features:**
  - Login with two roles. **Admin** manages all pets; **Regular** users see only the pets linked to their account.
  - Pet CRUD with a details window.
  - Add, delete and mark-complete for vaccinations and appointments.
  - Dashboard statistics.
  - An "upcoming in the next 30 days" list.
  - A smoke-test script (`test_run_checks.py`).
- **The code:** about 1,960 lines in `main.py`, plus an older, simpler prototype in `pawhealth/health.py`.
- **No README, no screenshots.** I can launch it and capture real screens, which would also be worth adding to the repo.
- **Authorship:** unclear; the commit is by "redstar122".

---

## 4. Creative portfolio (Google Drive) and recommended curation

| Drive folder | Contents | Verdict |
|---|---|---|
| **3D-Animated_AI-Storytelling / Bags-character** | Six-episode 3D-stylised AI character series with captions ("OMG", "ARAY KO"), set in luxury settings | ⭐ **Feature.** Shows story continuity, consistent characters and Taglish humour. |
| **AVATAR** | Three realistic AI avatar characters (Kian, Matris, Sitang) | ⭐ **Feature** as "AI Avatar / Character Design". |
| **ADS** | Seven UGC-style AI ad videos: podcast, reaction, split-screen formats | ⭐ **Feature** 3–4 of them. Food-truck, Never-ever, 4Things and Video-Reaction2 look strongest. **Skip Poop-Hook** on a public site. |
| **short-form** | 23 vertical "hook" videos for health and home-remedy content, using recurring AI characters | ⭐ **Feature** 4–6. Ketchup, Blueberry+lime, castor oil, egg+turmeric and Lemon read cleanest. |
| **Edits+AI** | Two videos mixing AI footage with editing and animated captions ("FOR BLOATING" rating overlay) | ⭐ **Feature.** Shows editing skill beyond generation. |
| **Graphics** | Stepprs massage-insole cutaway (2K/4K), Coron travel poster, Computer infographic, rhode "Pocket Blush" concept, Stanley "Daily Essential" concept, University enrollment-form UI | ✅ **Include.** Label the rhode and Stanley pieces as **concept / spec work**, since they are not client work. |
| **Creative-Posting-Soc-Med** | Instagram carousel about salon suites | ⚠️ **Do not use publicly.** The carousel shows a **"Snoop / @Whoissnoop" profile and a celebrity likeness**. On a portfolio that can read as impersonation. |
| **speed-net-test** | Internet speed-test screenshot | ❌ **Exclude.** It's a job-application artifact, not portfolio work. |

**Proposed website categories, based on what actually exists:**
1. AI Character Storytelling
2. AI UGC Ads
3. Short-Form Hooks
4. AI + Editing
5. Graphic & Product Design
6. UI Design

**⚠️ Rights question.** File names like `Booker_…_Post750_RED`, `DrLauryn_…` and `Tara_…_Post721` suggest these are **deliverables for your employer's channels**. Before they go on a public site I need your confirmation that you're allowed to show them (Question 3).

---

## 5. Resume audit

**What already works**
- Clean one-page layout.
- Education stated clearly, with the major.
- The internship bullets are specific.
- Technical and creative skills are separated.
- Contact line at the top.

**What needs fixing**

1. **The biggest problem: your actual AI content job is missing.** The only work entry is a 2022 high-school internship.
2. **"Expert", "Advanced AI Content Creator", "Any Graphic & Layout Design".** These are overclaims that recruiters discount, and "Any" reads as unfocused. Replace them with evidence: specific formats, tools and projects.
3. **No projects section.** Your three GitHub projects are your strongest technical proof and don't appear at all.
4. **The skills don't match your evidence.**
   - The resume lists Java; your repos are Python, JavaScript/React and Django.
   - The resume omits Python, Django, React, SQL and Git, which your repos prove.
5. **"ensuring 100% accuracy".** This is an unverifiable metric; I'll soften it.
6. **The summary is generic** ("passion for", "Committed to delivering high-quality…").
7. **Photo plus a two-column Canva layout.** Many ATS parsers mangle columns and images. The new version will be single-column, text-based and photo-free.
8. **No links:** GitHub, portfolio and OnlineJobs are all missing.
9. **The 2017 Computer Literacy certificate** is dated. I suggest dropping it unless you want to keep it.

---

## 6. Phase 2: Recommended positioning

**Title:** **Creative Technologist: AI Content & Web Development**

**Why this title:**
- **It's honest to the evidence.** You have roughly 6–8 months of paid AI video work **and** three working software projects with tests. Few candidates have both, and this title names the overlap instead of forcing a choice.
- **It avoids "AI tool user".** "Creative Technologist" implies you understand the systems behind the output. Your projects back that up: you wrote the hash table yourself.
- **It reads well to every audience you listed.**
  - Agencies scan for "AI content", "UGC" and "short-form".
  - Employers scan for "Python, Django, React".
  - Clients scan for proof.
  - The site and resume lead with creative work (paid, client-facing) and back it with development projects (academic, clearly labelled).

**Headline options for the website hero.** My pick is A.
- **A.** "I turn ideas into finished things, on screen and in code."
- **B.** "Creative work, built with a developer's discipline."
- **C.** "AI-assisted video and design, from someone who also writes the code."

**Draft personal statement (about 60 words, resume and site):**
> Creative technologist and BSIT student at the University of the Assumption. For the past several months I've produced AI-assisted short-form video, UGC-style ads and character-driven content for a remote client, using tools like Veo, Nano Banana, ElevenLabs and CapCut. I also build software: Django and React apps with hand-written data structures and automated tests. I care about finishing work properly, and I'm quick to learn whatever a project needs.

**Tone:** calm, specific and evidence-led. No "passionate", "expert" or "jack of all trades".

**Visual direction (preview of Phase 4):**
- Editorial layout on warm off-white, with a near-black ink tone and **one restrained accent (signal orange)**.
- Large serif display headings paired with a clean sans-serif body.
- Vertical video tiles in a "contact sheet" grid that plays on hover or click.
- Each development project gets its own layout:
  - **Sari-Sari:** a "data structure x-ray" panel.
  - **LabLend:** a request-and-response API card.
  - **PawHealth:** a desktop window frame.
- The site will be built in **Vite + React** (fast, Vercel-ready, minimal dependencies).
