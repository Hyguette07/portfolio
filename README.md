# Developer Portfolio

A premium, dark-first personal portfolio built with **Next.js 16 (App Router)**,
**TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lucide icons**.

The Projects section showcases the **first 10 public repositories** from
[github.com/Hyguette07](https://github.com/Hyguette07), with descriptions taken
from each repository's README — nothing invented.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Make it yours — one file

All content renders from **`src/data/profile.ts`**. Anything wrapped in
`[SQUARE BRACKETS]` is a placeholder waiting for your real information:

1. **Name, title, about, email, location, LinkedIn** — top of the file.
2. **Stats** — replace `[ADD]` for "Years coding" with your real number.
3. **Experience, Education, Leadership, Achievements** — replace the
   placeholder entries (add or remove entries freely; the layout adapts).
4. **Resume** — replace `public/resume.pdf` with your real CV (same filename).
5. **Projects** — already filled from GitHub; edit descriptions or add a
   `demo:` URL to any project to show a "Live demo" button.

## Design

Deliberate "systems blueprint" identity: deep ink-blue ground, status-light
amber accent, steel-blue secondary, engineering grid texture. Type is
Bricolage Grotesque (display) + Figtree (body) + IBM Plex Mono (annotations).
Animations respect `prefers-reduced-motion`.

## Structure

```text
src/
├── app/            layout (fonts, SEO), page, globals.css (design tokens), icon
├── components/     Navbar, Hero, About, Skills, Projects, Timeline,
│                   Experience, Education, Leadership, Achievements,
│                   ResumeCta, Contact, Footer, Reveal, SectionHeading, icons
└── data/
    └── profile.ts  ← the only file you need to edit
public/
└── resume.pdf      ← replace with your real CV
```

Contact form note: the form validates on the client and opens the visitor's
email app pre-filled (`mailto:`). To send real emails instead, add an API
route with an email provider and point the form's submit handler at it.
