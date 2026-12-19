# New Year 2027 – Interactive Experience

React + Vite + Framer Motion + Lucide. Frontend only, fully static.

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs ./dist
npm run preview   # test the production build
```

## Customize
- All text (wishes, surprise message, signature): `src/content.js`
- Colors and typography: `src/styles/global.css` (CSS variables at the top)
- Music: put a royalty-free `celebration.mp3` in `public/audio/` (optional; a soft generated pad plays if absent)

## Deploy
Asset paths are relative (`base: './'`), so the build works on any static host.

**Netlify / Vercel:** import the repo, build command `npm run build`, output directory `dist`.

**GitHub Pages:**
1. Push this project to a GitHub repo on the `main` branch.
2. In the repo go to Settings → Pages → Source: **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.
Your site will be at `https://<username>.github.io/<repo>/`.
