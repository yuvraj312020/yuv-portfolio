# Yuvraj — Personal Developer Portfolio

Modern, responsive personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features
- Dark-first futuristic design with Light/Dark theme toggle persisted in `localStorage`
- Interactive 3D-projected Neural Sphere (`HTML5 Canvas`) with mouse parallax
- Animated background particle network & architectural grid
- Interactive terminal introduction (`whoami`, `stack`, `clubs`, `focus`)
- Honest skill tiers (`Building With`, `Learning`, `Exploring`) without fake percentages
- Filterable Project Showcase with architecture preview modal
- Interactive Resume Preview, `.txt` summary export, and Print-to-PDF support
- Contact form with validation and optional Formspree / Web3Forms endpoint integration
- Centralized data editing via `src/data/portfolioData.js`

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Updating Personal Information, Links & Projects

Edit `src/data/portfolioData.js`:
- Update `PERSONAL_INFO.socials` with your real GitHub, LinkedIn, and Email
- Set `PERSONAL_INFO.contactFormEndpoint` to your Formspree or Web3Forms endpoint for live contact form emails
- Add/update entries in `PROJECTS`, `ACHIEVEMENT_SLOTS`, `SKILL_CATEGORIES`, and `EDUCATION_TIMELINE`

## Building & Deploying

```bash
npm run build
```

This creates a production bundle in `dist/`, ready to deploy on **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
