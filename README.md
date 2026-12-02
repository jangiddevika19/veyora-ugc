# VEYORA UGC – Portfolio Website

React + Vite + Tailwind CSS. Faceless creator brand; no personal details are used anywhere.

## Run it

```bash
npm install
npm run dev        # development at http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Add your five videos

Save your MP4 files in `src/assets/videos/` using the file names listed in
`src/assets/videos/README.md`. They show up on the cards automatically
(restart `npm run dev` if it was already running). Until then each card shows a
"Video coming soon" placeholder with a **Preview a local MP4** button for quick testing.

## Edit content

Everything editable (headline, text, services, email, Instagram link, video titles and
file names) is in **`src/data/content.js`**.

- Email: `brand.email`
- Instagram: `brand.instagramUrl` and `brand.instagramHandle`

## Optional: your own hero photo

Save a photo as `src/assets/hero.jpg` (or `.png` / `.webp`) and it replaces the illustration.
Use your own product imagery only.

## Honesty notes

The five videos are labelled "AI-assisted sample concept" with a disclaimer that they are
not paid brand collaborations. There are no testimonials, statistics or partnerships on
the site. Keep it that way unless they are real.

## Deploy

Run `npm run build` and upload `dist/` to Netlify, Vercel, Cloudflare Pages or any static host.
Before launch, set your final domain in `index.html` meta tags if you add canonical or social image tags.
