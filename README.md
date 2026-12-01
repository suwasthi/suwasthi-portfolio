# Suwasthiga Nagendramoorthy · Portfolio

Personal portfolio built with **React 19** and **Vite**.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.

To update your existing Vercel portfolio instead, replace the files in that project's repository with these and push.

## Where to edit things

| What | File |
| --- | --- |
| Projects, skills, journey, links, email | `src/data.js` |
| Your photo | `src/assets/photo.jpg` (keep it square) |
| Colours, fonts, layout | `src/styles.css` |
| Each section | `src/components/` |

## Features

- Logic analyzer you can probe, and a terminal you can type commands into
- Searchable projects with tilting cards and a detail view (swipe on phones)
- Scroll-driven journey timeline with filters
- Skills playground: drag and throw the skills around
- Search everything with Ctrl K / ⌘ K
- Works on phones, tablets and desktops, in light and dark mode, and respects reduced-motion settings
