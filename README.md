# Sakchyam Rauniyar — Portfolio

A personal portfolio built with an **editorial / brutalist** design language: warm paper, ink,
acid-lime accents, big Fraunces serif type, hard shadows and tactile motion.

## Tech stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** for motion
- **Lucide** icons

## Sections

Hero · About · Education · Projects · Skills · Contact

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build      # production build (root base)
npm run preview    # preview the build
```

## Deploy to GitHub Pages

The site is published from the `gh-pages` branch at:

**https://sakshamrauniyarwork-art.github.io/portfolio/**

To publish updates:

```bash
npm run deploy
```

This builds with `--base=/portfolio/` and pushes `dist` to the `gh-pages` branch.
GitHub Pages then serves it automatically.

> If you rename the repository, update the `--base` value in the `build:pages`
> script inside `package.json`.

## Editing content

| What | Where |
| --- | --- |
| Hero / name / intro | `src/sections/Hero.jsx` |
| About copy + stats | `src/sections/About.jsx` |
| Education | `src/sections/Education.jsx` |
| Projects | `src/sections/Projects.jsx` |
| Skills | `src/sections/Skills.jsx` |
| Email / social links | `src/sections/Contact.jsx` |
| Colors / fonts / theme | `src/index.css` |
