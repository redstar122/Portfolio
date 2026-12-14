/* ------------------------------------------------------------------
   All website copy, links and media live in this one file.
   To update the site, edit the values below. Nothing else needs to change.
   Media paths point into /public/media (see README.md → "Update content").
------------------------------------------------------------------- */

export const person = {
  name: 'Rhedjhie S. Calma',
  shortName: 'Rhedjhie Calma',
  title: 'Creative Technologist',
  subtitle: 'AI Content & Web Development',
  location: 'Pampanga, Philippines',
  email: 'rhedjhiecalma33@gmail.com',
  resumePdf: '/Rhedjhie-Calma-Resume.pdf',
  resumeDocx: '/Rhedjhie-Calma-Resume.docx',
  // Add a professional photo later: put it in /public/media/portrait.jpg and set this to '/media/portrait.jpg'.
  portrait: null,
  availability: 'Open to part-time and remote work',
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/rhedjhie-calma-8510743b9/',
  github: 'https://github.com/redstar122',
  onlinejobs: 'https://www.onlinejobs.ph/jobseekers/info/4874093',
  tiktok: 'https://www.tiktok.com/@cinemaprompt.tea',
  facebookPage: 'https://www.facebook.com/profile.php?id=61590570145317',
};

export const socials = [
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: 'OnlineJobs.ph', href: links.onlinejobs },
  { label: 'TikTok', href: links.tiktok },
  { label: 'Facebook', href: links.facebookPage },
];

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  eyebrow: 'Rhedjhie S. Calma · Creative Technologist',
  headline: ['I turn ideas into', 'finished things,', 'on screen and in code.'],
  intro:
    'I produce AI-assisted short-form video, UGC-style ads and character-driven stories, and I build web applications with the same care for detail. Based in the Philippines, working remotely.',
};

export const about = {
  lead: 'I like the moment an idea stops being an idea and becomes something people can',
  leadEm: 'watch, click or use.',
  paragraphs: [
    'I’m an Information Technology student at the University of the Assumption, majoring in Web and Mobile Development. For the past six months I’ve also worked part-time with a remote client, producing AI-assisted videos for social media, from the first prompt to the final caption.',
    'Working on both sides taught me that creative work and technical work reward the same habits. You plan before you generate. You check the details nobody asked you to check. You don’t stop at “good enough” when one more pass would make it right.',
    'I don’t limit myself to one discipline. If a project needs a tool I haven’t used yet, I learn it. What stays constant is the standard: I want to hand over work I’m genuinely proud of, whatever the size of the job.',
  ],
  traits: [
    { k: 'Detail-oriented', v: 'Consistent characters, clean cuts, tested code.' },
    { k: 'Adaptable', v: 'Comfortable picking up new tools and workflows quickly.' },
    { k: 'Resourceful', v: 'Finds a working path when the obvious one is blocked.' },
    { k: 'Reliable', v: 'Takes ownership and finishes what was agreed.' },
  ],
  facts: [
    { k: 'Based in', v: 'Pampanga, Philippines' },
    { k: 'Studying', v: 'BS Information Technology' },
    { k: 'Working', v: 'Remote, part-time' },
    { k: 'English', v: 'C1 Advanced' },
  ],
};

export const services = [
  {
    no: '01',
    title: 'AI Video Production',
    body: 'Vertical videos generated and directed with Google Flow (Veo) and Nano Banana: consistent characters, believable settings, and scenes planned shot by shot.',
    tags: ['Veo', 'Nano Banana', 'Prompting'],
    proof: { label: 'See AI storytelling', filter: 'story' },
  },
  {
    no: '02',
    title: 'UGC-Style Ads & Hooks',
    body: 'Talking-head, podcast, reaction and split-screen ad formats, plus scroll-stopping opening hooks for health and lifestyle content.',
    tags: ['UGC', 'Hooks', 'Short-form'],
    proof: { label: 'See ads & hooks', filter: 'ads' },
  },
  {
    no: '03',
    title: 'Video Editing',
    body: 'Editing in CapCut with ElevenLabs voice: pacing, B-roll, animated captions and on-screen text made for viewers watching on a phone.',
    tags: ['CapCut', 'ElevenLabs', 'Captions'],
    proof: { label: 'See AI + editing', filter: 'edit' },
  },
  {
    no: '04',
    title: 'Graphic & Visual Design',
    body: 'Product visuals, social graphics, posters, infographics and form layouts in Canva and Figma.',
    tags: ['Canva', 'Figma', 'Layout'],
    proof: { label: 'See design work', filter: 'design' },
  },
  {
    no: '05',
    title: 'Web Development',
    body: 'Web apps with Django and React, from data models and access control to testing. Readable code, documented and checked.',
    tags: ['Django', 'React', 'Python'],
    proof: { label: 'See dev projects', href: '#projects' },
  },
];

/* ------------------------------ CREATIVE WORK ------------------------------ */
// kind: 'video' (src = full video, loop = short muted preview) or 'image'.
// Videos are 9:16 unless ratio says otherwise.

export const creativeCategories = [
  { id: 'all', label: 'All work' },
  { id: 'story', label: 'AI Character Storytelling' },
  { id: 'ads', label: 'UGC Ads & Hooks' },
  { id: 'avatar', label: 'AI Characters' },
  { id: 'edit', label: 'AI + Editing' },
  { id: 'design', label: 'Graphic Design' },
];

const v = (slug, rest) => ({
  kind: 'video',
  src: `/media/video/${slug}.mp4`,
  loop: `/media/video/${slug}.loop.mp4`,
  poster: `/media/video/${slug}.jpg`,
  ratio: '9 / 16',
  ...rest,
});

export const creativeWork = [
  // Personal project: 3D-style AI character series
  v('story-ep1', { cat: 'story', title: 'Character series, Ep. 1', note: 'Personal project · 3D-style AI characters', featured: true }),
  v('story-ep2', { cat: 'story', title: 'Character series, Ep. 2', note: 'Personal project · Taglish captions' }),
  v('story-ep3', { cat: 'story', title: 'Character series, Ep. 3', note: 'Personal project' }),
  v('story-ep4', { cat: 'story', title: 'Character series, Ep. 4', note: 'Personal project', featured: true }),
  v('story-ep5', { cat: 'story', title: 'Character series, Ep. 5', note: 'Personal project' }),
  v('story-ep6', { cat: 'story', title: 'Character series, Ep. 6', note: 'Personal project' }),

  // Client work: UGC-style ads
  v('ad-podcast', { cat: 'ads', title: 'Podcast-style ad', note: 'Client work · UGC format', featured: true }),
  v('ad-talking-head', { cat: 'ads', title: 'Talking-head ad', note: 'Client work · UGC format' }),
  v('ad-split-screen', { cat: 'ads', title: 'Split-screen explainer', note: 'Client work · UGC format' }),
  v('ad-reaction-1', { cat: 'ads', title: 'Reaction ad', note: 'Client work · picture-in-picture' }),
  v('ad-reaction-2', { cat: 'ads', title: 'Reaction ad, alt. cut', note: 'Client work · picture-in-picture' }),
  v('ad-street', { cat: 'ads', title: 'Street-scene ad', note: 'Client work · cinematic UGC' }),

  // Client work: short-form hooks
  v('hook-ketchup', { cat: 'ads', title: 'Hook: homemade ketchup swap', note: 'Client work · short-form hook', featured: true }),
  v('hook-blueberry', { cat: 'ads', title: 'Hook: blueberry + lime', note: 'Client work · short-form hook' }),
  v('hook-castor-oil', { cat: 'ads', title: 'Hook: castor oil', note: 'Client work · short-form hook' }),
  v('hook-turmeric', { cat: 'ads', title: 'Hook: egg + turmeric', note: 'Client work · short-form hook' }),
  v('hook-oranges', { cat: 'ads', title: 'Hook: oranges + baking soda', note: 'Client work · short-form hook' }),
  v('hook-pumpkin', { cat: 'ads', title: 'Hook: pumpkin seeds', note: 'Client work · short-form hook' }),
  v('hook-lemon', { cat: 'ads', title: 'Hook: vinegar + lemon', note: 'Client work · short-form hook' }),
  v('hook-salt', { cat: 'ads', title: 'Hook: salt in socks', note: 'Client work · short-form hook' }),
  v('hook-zuki', { cat: 'ads', title: 'Hook: don’t throw the peel', note: 'Client work · short-form hook' }),

  // AI avatars
  { kind: 'image', cat: 'avatar', title: 'AI character: Kian', note: 'Character reference image', src: '/media/avatar/kian.webp', ratio: '1536 / 2752', featured: true },
  { kind: 'image', cat: 'avatar', title: 'AI character: Matris', note: 'Character reference image', src: '/media/avatar/matris.webp', ratio: '1536 / 2752' },
  { kind: 'image', cat: 'avatar', title: 'AI character: Sitang', note: 'Character reference image', src: '/media/avatar/sitang.webp', ratio: '1536 / 2752' },

  // AI + editing
  v('edit-rating', { cat: 'edit', title: 'Food rating edit', note: 'AI footage + motion captions', featured: true }),
  v('edit-foods', { cat: 'edit', title: 'Food ranking edit', note: 'AI footage + animated chart' }),

  // Graphic design
  { kind: 'image', cat: 'design', title: 'Massage insole cutaway', note: 'Product visual · AI-assisted render', src: '/media/design/insole-cutaway.webp', ratio: '9 / 16', featured: true },
  { kind: 'image', cat: 'design', title: 'Coron travel poster', note: 'Poster design', src: '/media/design/coron-poster.webp', ratio: '4 / 5' },
  { kind: 'image', cat: 'design', title: 'Pocket Blush concept ad', note: 'Spec concept · not affiliated with the brand', src: '/media/design/pocket-blush.webp', ratio: '1414 / 2000' },
  { kind: 'image', cat: 'design', title: 'Daily Essential tumbler ad', note: 'Spec concept · not affiliated with the brand', src: '/media/design/tumbler-ad.webp', ratio: '4 / 5' },
  { kind: 'image', cat: 'design', title: '“Know About Computers” infographic', note: 'Infographic layout', src: '/media/design/computer-infographic.webp', ratio: '2 / 5' },
  { kind: 'image', cat: 'design', title: 'Student enrollment form UI', note: 'Form & UI layout', src: '/media/design/enrollment-form.webp', ratio: '2 / 3' },
];

export const publishedWork = {
  intro: 'Some of the videos I produced were published on the client’s social channels. These links open on Instagram and Facebook.',
  items: [
    { label: 'Instagram reel', platform: 'Instagram', href: 'https://www.instagram.com/reel/Df-Y5_PNsa5/' },
    { label: 'Instagram post', platform: 'Instagram', href: 'https://www.instagram.com/p/Dctd5qCiGFe/' },
    { label: 'Facebook reel', platform: 'Facebook', href: 'https://www.facebook.com/reel/1739821746947412' },
  ],
  own: {
    title: 'My own channel',
    body: 'I also run my own 3D-style AI animated story series for a Filipino audience. It’s where I test new characters, formats and storytelling ideas.',
    items: [
      { label: 'TikTok @cinemaprompt.tea', href: 'https://www.tiktok.com/@cinemaprompt.tea' },
      { label: 'Facebook page', href: 'https://www.facebook.com/profile.php?id=61590570145317' },
    ],
  },
};

/* ------------------------------ DEV PROJECTS ------------------------------ */

export const projects = {
  sari: {
    id: 'sari-sari',
    title: 'Sari-Sari Store POS & Inventory',
    kicker: 'Point of sale · Data structures',
    type: 'Team academic project · Data Structures & Algorithms',
    // Fill in once confirmed, e.g. 'I built the HashTable and the POS scan flow.'
    role: '',
    summary:
      'A point-of-sale and inventory app for small Filipino neighborhood stores. A store owner scans a barcode, the product appears instantly, and the item running lowest on stock is always flagged first.',
    problem:
      'Small stores often track sales and stock by memory or in a notebook. Finding a price, spotting what’s about to run out, and undoing a mistake at the counter should all be instant.',
    features: [
      'Barcode and name search at the cashier, with quantity checks against stock',
      'Cart with undo (including Ctrl+Z), cash, change and an on-screen receipt',
      'Low-stock alerts ordered from most to least critical',
      'Dashboard with 7-day sales chart, sales history, categories and settings',
      'Data saved in the browser, so it works offline',
    ],
    dsa: [
      { name: 'HashTable', use: 'Barcode → product lookup', how: 'Rolling hash, separate chaining, doubles and rehashes at 0.75 load', big: 'O(1) avg' },
      { name: 'MinHeap', use: 'Lowest stock always on top', how: 'Array heap with a position map (stored in the HashTable) for fast updateKey()', big: 'O(log n)' },
      { name: 'Stack', use: 'Undo for cart actions', how: 'Linked-list stack of reversible add, change, void and clear records', big: 'O(1)' },
    ],
    stats: [
      { k: '35', v: 'unit tests' },
      { k: '24', v: 'functional test cases' },
      { k: '0', v: 'built-in Map/Set/sort used' },
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'Tailwind CSS v4', 'LocalStorage'],
    github: 'https://github.com/redstar122/Sari-sari-Store',
    demo: '/demo/sari-sari/',
    shots: [
      { src: '/media/projects/sari-dashboard.webp', alt: 'Sari-Sari Store dashboard with sales chart and most-critical stock item' },
      { src: '/media/projects/sari-pos.webp', alt: 'Cashier screen with barcode input, product details and cart' },
      { src: '/media/projects/sari-dsa.webp', alt: 'DSA Inspector showing hash table buckets and load factor' },
      { src: '/media/projects/sari-heap.webp', alt: 'DSA Inspector showing the min-heap tree, undo stack and operation log' },
    ],
  },
  lablend: {
    id: 'lablend',
    title: 'LabLend',
    kicker: 'Django web app · Access control',
    type: 'Team academic project',
    role: '',
    summary:
      'An IT laboratory equipment borrowing system. The lab custodian records who borrowed what and when it’s due; the system keeps every item’s status correct automatically.',
    problem:
      'Paper borrowing logs make it hard to know which equipment is out, who has it, and what is overdue.',
    features: [
      'Custodian-only access: a custom @custodian_required decorator, plus a login form that refuses non-staff accounts',
      'Dashboard with live totals and recent borrowing records',
      'Equipment and borrowing records with add, edit, delete and “mark as returned”',
      'Status updates itself: borrowing sets Borrowed, returning sets Available, overdue is detected by date',
      'Business rules enforced, e.g. under-repair or already-borrowed items can’t be borrowed',
      'Live search powered by the Fetch API and a JSON endpoint',
    ],
    api: {
      request: 'GET /api/equipment/?status=available',
      response: `{
  "equipment": [
    {
      "id": 2,
      "name": "HDMI Cable (3m)",
      "category": "Cables",
      "serial_number": "HDMI-001",
      "status": "Available"
    }
  ]
}`,
      codes: [
        { code: '200', text: 'Custodian signed in' },
        { code: '401', text: 'Not signed in (JSON, no redirect)' },
        { code: '403', text: 'Signed in, but not staff' },
        { code: '400', text: 'Unknown status filter' },
      ],
    },
    stats: [
      { k: '28', v: 'automated Django tests' },
      { k: '5 + 5', v: 'Selenium IDE & Postman scenarios' },
    ],
    stack: ['Python', 'Django 5', 'SQLite', 'Bootstrap 5', 'JavaScript (Fetch API)'],
    github: 'https://github.com/redstar122/Project-Idea-LabLend',
    demo: null,
    shots: [
      { src: '/media/projects/lab-dashboard.webp', alt: 'LabLend dashboard with total, available, borrowed and overdue counts' },
      { src: '/media/projects/lab-equipment.webp', alt: 'Equipment list with status badges and search' },
      { src: '/media/projects/lab-borrowing.webp', alt: 'Borrowing records with Borrowed and Overdue statuses' },
      { src: '/media/projects/lab-login.webp', alt: 'Custodian login page' },
    ],
  },
  pawhealth: {
    id: 'pawhealth',
    title: 'PawHealth',
    kicker: 'Python desktop app',
    type: 'Academic project',
    role: '',
    summary:
      'A pet vaccination tracker built as a Python desktop application. It keeps each pet’s vaccinations and vet appointments in one place and shows what’s coming up.',
    problem:
      'Vaccination dates and vet visits are easy to forget when they live on paper cards or in someone’s memory.',
    features: [
      'Sign-in with two roles: Admin sees every pet, owners see only the pets linked to their account',
      'Passwords stored as SHA-256 hashes',
      'Add, edit, view and delete pets, each with its own details window',
      'Vaccination and appointment records that can be marked as done',
      'Dashboard stats and an “upcoming in the next 30 days” list',
      'Data stored in CSV files, with a smoke-test script',
    ],
    roles: [
      { role: 'Admin', can: ['All pets', 'Add / edit / delete', 'All records'] },
      { role: 'Owner', can: ['Own pets only', 'Add / edit own pets', 'Vaccinations, visits, upcoming list'] },
    ],
    stack: ['Python', 'Tkinter / ttk', 'Pillow', 'CSV', 'hashlib'],
    github: 'https://github.com/redstar122/pet-health',
    demo: null,
    logo: '/media/projects/pawhealth-logo.webp',
  },
};

/* ------------------------------ EXPERIENCE ------------------------------ */

export const experience = [
  {
    role: 'AI Content Creator & Video Editor',
    org: 'Remote client, via OnlineJobs.ph',
    type: 'Part-time · Remote',
    dates: 'Jun 2026 – Present',
    points: [
      'Produce vertical short-form videos for health and wellness social channels: hook-driven reels, UGC-style ads, and reaction and split-screen formats.',
      'Generate scenes and recurring AI characters with Google Flow (Veo) and Nano Banana, keeping faces, settings and style consistent across a series.',
      'Edit in CapCut with ElevenLabs voice: pacing, cuts, B-roll, animated captions and on-screen text.',
      'Delivered videos that were published on the client’s Instagram and Facebook channels.',
    ],
  },
  {
    role: 'Office Assistant',
    org: 'Municipality of Guagua, Pampanga',
    type: 'Senior High School internship',
    dates: '2022',
    points: [
      'Organized and encoded municipal records in Microsoft Excel, double-checking entries for accuracy.',
      'Prepared formula-based summaries for departmental reporting, and supported digital filing and office software.',
    ],
  },
];

export const education = {
  degree: 'BS Information Technology',
  major: 'Major in Web and Mobile Development',
  school: 'University of the Assumption',
  place: 'San Fernando, Pampanga',
  dates: '2023 – Present',
};

export const certifications = [
  { name: 'IT Specialist: Databases', issuer: 'Certiport · Pearson', date: 'Dec 2026' },
  { name: 'IT Specialist: Python', issuer: 'Certiport · Pearson', date: 'May 2026' },
  { name: 'IT Specialist: Cybersecurity', issuer: 'Certiport · Pearson', date: 'Dec 2025' },
];

/* ------------------------------ TOOLS ------------------------------ */

export const toolGroups = [
  {
    title: 'AI generation',
    note: 'Used in client and personal work',
    items: [
      { name: 'Google Flow / Veo', what: 'AI video scenes' },
      { name: 'Nano Banana', what: 'AI images & characters' },
      { name: 'ElevenLabs', what: 'AI voice' },
    ],
  },
  {
    title: 'Editing & design',
    note: 'Used in client and personal work',
    items: [
      { name: 'CapCut', what: 'Video editing & captions' },
      { name: 'Canva', what: 'Graphics & layouts' },
      { name: 'Figma', what: 'UI & layout design' },
    ],
  },
  {
    title: 'Languages',
    note: 'Used in projects & coursework',
    items: [
      { name: 'Python', what: 'Django, Tkinter · ITS certified' },
      { name: 'JavaScript', what: 'React, Fetch API' },
      { name: 'HTML & CSS', what: 'Tailwind CSS, Bootstrap' },
      { name: 'SQL', what: 'SQLite · ITS Databases certified' },
      { name: 'Java', what: 'Coursework' },
      { name: 'C++', what: 'Coursework' },
    ],
  },
  {
    title: 'Frameworks & workflow',
    note: 'Used in the projects above',
    items: [
      { name: 'Django', what: 'Web framework' },
      { name: 'React + Vite', what: 'Front-end apps' },
      { name: 'Git & GitHub', what: 'Version control' },
      { name: 'Selenium IDE · Postman', what: 'Testing' },
    ],
  },
];
