# Uzair Tasawar — Portfolio

Portfolio site for **Uzair Tasawar**, commis de cuisine / sushiman at **Côté Sushi, Lyon**.

Built with React 19, Vite 7, Tailwind CSS v4 and Framer Motion. Bilingual (FR / EN), dark & light
themes, fully responsive, accessible.

---

## Quick start

```bash
npm install     # already done once
npm run dev     # http://localhost:5173
```

Other commands:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                    |
| `npm run build`   | Production build into `dist/`                 |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | ESLint over the whole project                 |

---

## Adding your own photos

Put your images in [public/images/](public/images/) using these exact names:

```
profile.jpg          your portrait (hero section, 4:5 portrait crop)
california.jpg       maki.jpg          poke.jpg        poke-maracuja.jpg
gyoza.jpg            donburi.jpg       rice.jpg        veggies.jpg
```

They are picked up automatically. If a file is missing the site falls back to an online photo,
and if that fails too it shows a tinted card with the dish name — the layout never breaks.

---

## Editing your information

Everything personal lives in **one file**: [src/data/profile.js](src/data/profile.js)

```js
export const profile = {
  phone: '+33 7 74 74 26 93',
  email: 'uzairtasawar123@gmail.com',
  ...
  showFullAddress: false,   // ← set true to display your full street address
  socials: {
    linkedin: '',           // ← paste your profile URL to show the icon
    instagram: '',
  },
}
```

**Privacy note:** the site shows only `Villeurbanne 69100, France` by default. Your full street
address is stored in `profile.fullAddress` but is **not rendered** unless you flip
`showFullAddress` to `true`. A public portfolio with a home address on it is worth thinking
twice about.

All the wording (French and English) is in
[src/i18n/translations.js](src/i18n/translations.js) — edit text there, not in the components.

---

## Project structure

```
src/
├── App.jsx                  section order
├── main.jsx                 entry, wraps app in Theme + Language providers
├── index.css                design tokens, Tailwind v4 theme, utilities
├── components/
│   ├── Navbar.jsx           sticky nav, scroll-spy, mobile sheet, FR/EN + theme toggles
│   ├── Hero.jsx             headline, portrait, floating badges
│   ├── Stats.jsx            animated count-up numbers
│   ├── About.jsx            bio, trait cards, details panel
│   ├── Specialties.jsx      filterable dish gallery + lightbox + marquee
│   ├── Experience.jsx       Côté Sushi timeline card
│   ├── Skills.jsx           animated skill meters, languages, tools
│   ├── Education.jsx        UET Lahore + Lyon 1 cards
│   ├── Contact.jsx          contact channels + mailto form
│   ├── Footer.jsx
│   ├── ScrollProgress.jsx
│   └── ui/                  Reveal, SectionHeading, SmartImage
├── context/                 ThemeContext, LanguageContext
├── data/profile.js          ← all your personal data
├── hooks/                   useScrollSpy, useCountUp
└── i18n/translations.js     ← all FR + EN copy
```

---

## Deploying

The build output is a static folder — any host works.

**Netlify / Vercel:** connect the repo, build command `npm run build`, publish directory `dist`.

**GitHub Pages:** add `base: '/<repo-name>/'` to [vite.config.js](vite.config.js), run
`npm run build`, and publish `dist/`.

---

## Notes

- Colors, fonts and spacing are defined as tokens in the `@theme` block of
  [src/index.css](src/index.css). Change `--color-salmon-*` to restyle the whole site.
- The contact form opens the visitor's email client with a pre-filled message (`mailto:`).
  No backend, no data leaves the browser. To collect messages server-side instead, swap the
  `submit` handler in [src/components/Contact.jsx](src/components/Contact.jsx) for a Formspree
  or Netlify Forms endpoint.
- Animations respect `prefers-reduced-motion`.
