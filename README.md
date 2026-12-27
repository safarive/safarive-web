# Safarive website (safarive-web)

Public marketing site: React, Vite, TypeScript, Tailwind CSS.

## Run (Node 18+)
    npm install
    npm run dev
    npm run build    # output in dist/

## Deploy
Build command `npm run build`, output folder `dist`. Vercel (`vercel.json`), Netlify and Cloudflare Pages (`public/_redirects`) handle page refreshes.
GitHub Pages: publish `dist` at a custom domain root (safarive.com). The build adds `404.html` for direct links. A project subpath needs `base` in `vite.config.ts`.

## Before launch
- The contact form is a demo and sends nothing.
- `/login` and `/signup` are served by safarive-platform. If this site takes over safarive.com, route those two paths to the platform, or they will show "Page not found".
- Check that the Unsplash photos load and suit each caption; replace with your own where needed.
- Confirm hello@safarive.com receives mail.
