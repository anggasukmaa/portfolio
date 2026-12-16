# Portfolio — Angga Sukma Wahyu Pratama Putra

Next.js 15 (App Router) · React 19 · TypeScript · Framer Motion · Lenis smooth scroll · next-themes (dark/light).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content
Everything lives in `src/data/content.ts` (name, bio, education, tech stack, website & landing-page projects).
- Mark a project as full-stack with `fullstack: true` (shows a badge).
- Photo: replace `public/profile.png`.
- Colors / fonts / spacing: CSS variables at the top of `src/app/globals.css`.

## Deploy: GitHub → Vercel
1. Create an empty repo on GitHub (e.g. `portfolio`).
2. `git init && git add . && git commit -m "Initial portfolio" && git branch -M main`
3. `git remote add origin https://github.com/<username>/portfolio.git && git push -u origin main`
4. vercel.com → **Add New → Project** → import the repo. Framework is auto-detected as Next.js; no env vars needed. Click **Deploy**.
5. Custom domain: Project → Settings → Domains. Every push to `main` redeploys automatically.
