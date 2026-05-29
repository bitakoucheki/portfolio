# Bita Khodadad Kouchaki — Developer Portfolio

A modern, dark, animated portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.
Theme: "Data Observatory" — deep navy, teal/cyan accents, animated neural-network particle background.

---

## Quick Start (run it locally)

You need [Node.js](https://nodejs.org) (v18 or newer) installed.

```bash
npm install      # install dependencies (one time)
npm run dev      # start local dev server → http://localhost:5173
npm run build    # build for production → outputs to /dist
npm run preview  # preview the production build locally
```

---

## How to Edit Your Content

**Almost everything you'll ever change lives at the top of `src/App.jsx`** — look for the
`/* ---------- DATA ---------- */` block. Update the plain-English objects there:

| What to change | Edit this object in `src/App.jsx` |
|---|---|
| Name, tagline, email, links | `profile` |
| About paragraphs & stats | `about` |
| Jobs / co-op | `experience` |
| Projects | `projects` |
| Skills + bar levels (0–100) | `skillGroups` |
| Degrees | `education` |
| Certificates | `certifications` |
| Awards / volunteering | `achievements` |

No need to touch any component code for normal updates.

### Add your résumé
Drop your PDF into the `public/` folder named exactly:
```
Bita_Khodadad_Kouchaki_Resume.pdf
```
The "Resume" buttons already link to it. (Different name? Update `profile.resumeFile`.)

### Add your real GitHub / demo links
In `projects`, replace the `"#"` placeholders in each `links: { github, demo }`.
Set `demo: null` to hide a project's demo button.
Also update `profile.github` at the top.

---

## Deploy It (free, gives you a public link)

You do **not** need Wix or any paid tool. Pick one:

### Option A — Vercel (recommended, easiest)
1. Push this folder to a new GitHub repo (see below).
2. Go to [vercel.com](https://vercel.com) → "Add New Project" → import your repo.
3. Vercel auto-detects Vite. Just click **Deploy**.
4. You get a live link like `https://bita-portfolio.vercel.app` — share that anywhere.

### Option B — Netlify
1. Push to GitHub (below).
2. [netlify.com](https://netlify.com) → "Add new site" → import repo.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
4. Deploy → get your live link.

### Option C — GitHub Pages
1. Push to GitHub.
2. Set `base: "/your-repo-name/"` in `vite.config.js`.
3. Run `npm run build`, then serve the `/dist` folder via Pages.
(Vercel/Netlify are simpler — use those unless you specifically want Pages.)

### Pushing to GitHub (first time)
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

---

## For your COOP 2100 ePortfolio
Your graded course portfolio must be built in **WordPress** (per the course manual).
This React site is best used as an **artifact** inside that WordPress portfolio:
link to your live Vercel URL under "Building Credentials" / "Course Projects" and write a
reflection tagging it with competencies like *Communication Skills*, *Use of Engineering Tools*,
and *Design*. You get the impressive recruiter-facing site **and** feed the graded portfolio.

---

## Tech & Notes
- **React 18 + Vite** — fast, modern build tooling
- **Tailwind CSS** — utility styling
- **Framer Motion** — scroll reveals, hovers, the rotating hero title
- **lucide-react** — icons
- Custom **canvas particle field** — pure canvas, scales down on mobile, respects `prefers-reduced-motion`
- **SEO**: meta tags + Open Graph in `index.html`
- **Accessibility**: semantic sections, reduced-motion support, keyboard-reachable nav
- Production bundle ≈ 96 KB gzipped

© Bita Khodadad Kouchaki. You own all of this code — edit freely.
