# Doctor Portfolio — Template 1: Modern Clinical

A React + Vite implementation of the Modern Clinical portfolio template (Dr. Aris Thorne example).

## Run locally

```bash
npm install
npm run dev      # opens http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the built bundle
```

## Project structure

```
template1/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data.js              # sample doctor data — replace with real form output
    ├── styles.css           # design tokens + all section styles
    └── components/
        ├── Icons.jsx
        ├── TopNav.jsx
        ├── Hero.jsx
        ├── TrustStrip.jsx
        ├── Expertise.jsx
        ├── Impact.jsx
        ├── Research.jsx
        ├── Trust.jsx        # FAQ + tips
        ├── Logistics.jsx    # contact, hours, social
        ├── Footer.jsx
        └── MobileFab.jsx
```

## Visual system

- **Palette:** ivory canvas (`#F6F2EA`), deep teal brand (`#134E5E`), mint accent (`#3FB8A0`).
- **Type:** Fraunces (display) + Inter (body) + JetBrains Mono (numerals).
- **Hero:** centered, 7+5 grid with circular headshot.
- **Sections:** alternate ivory/white surfaces, no rules.
- **FAQ:** bordered accordion with chevron.
- **Service grid:** 3-up cards with shadow on hover.

See `../doctor-portfolio-design-spec.md` for the full spec.

## Plugging in real data

Replace `src/data.js` with the JSON your intake form produces. The shape is documented in §11 of the spec.
