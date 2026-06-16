# Symbiotes — MarTech Agency Site

A refined rebuild of [symbiotes.in](https://www.symbiotes.in): same brand (black canvas + electric‑lime `#aaff03`), dramatically better execution. Built around one concept — **"The Growth Line"**, a continuous SVG spine that draws across the whole page as you scroll — with each section as its own scene and a live, AI‑powered marketing‑angle generator.

## Stack

- **Next.js 16** (App Router, `src/`, `@/*` alias) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css` — re‑theme from ~10 values)
- **Framer Motion** (scroll‑linked motion, kinetic type), **Lenis** (smooth scroll)
- **Raw WebGL** hero shader (no three.js) · **recharts** (lazy‑loaded mini charts)
- **`@google/genai`** — Gemini with Google Search grounding (server‑side only)

## Local development

```bash
npm install

# create your env file and add a Gemini key
cp .env.example .env.local
#   then edit .env.local:  GEMINI_API_KEY=your_key_here   (https://aistudio.google.com/apikey)

npm run dev          # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

> **Env precedence note:** `.env.local` overrides `.env` in Next.js. Put the key in **one** file with a real value — don't leave a blank `GEMINI_API_KEY=` in `.env.local` while the real key sits in `.env`, or the blank wins.

## The AI Angle Generator

The hero's generator (`src/components/AngleGenerator.tsx`) POSTs to `src/app/api/angles/route.ts`, which calls **Gemini with `googleSearch` grounding**. Each of the 3 returned angles has a name, hook, rationale, a small bar chart of data points, and a **"Backed by live research"** badge with a source link (or **"AI estimate"** when a figure couldn't be grounded — guesses are never presented as fact).

The `GEMINI_API_KEY` is read **server‑side only** and never reaches the browser. Without a key, the route returns a graceful error and the UI shows a retry state.

## Deploy to Vercel

1. **Import** the repo into Vercel.
2. **Framework Preset:** `Next.js` · **Root Directory:** `./` (repo root) · Build/Install/Output: **defaults**.
   _(A `vercel.json` pins the framework to `nextjs` as a safeguard.)_
3. **Environment Variable:** add `GEMINI_API_KEY` (Production + Preview). It's server‑side — **no** `NEXT_PUBLIC_` prefix.
4. **Redeploy** after adding env (env changes only apply to new builds).

### Troubleshooting `404: NOT_FOUND` on a fresh deploy

The build is verified clean (fresh `npm install` + `next build` passes). If Vercel serves its own `404: NOT_FOUND`, the deployment isn't being treated as a Next.js app — check **Project → Settings → General**:

- **Framework Preset** must be **Next.js** (not "Other").
- **Root Directory** must be `./` (this app lives at the repo root).
- **Output Directory** must be **empty/default** (not `out`/`public`).

Fix those and redeploy. (The included `vercel.json` should force the Next.js preset on the next deploy.)

### Notes

- The grounded Gemini call can be slow; the API route sets `maxDuration = 60` so it doesn't hit Vercel's short default timeout.
- `metadataBase` in `src/app/layout.tsx` is set to `https://www.symbiotes.in` (for absolute OG/Twitter image URLs) — change it to your production domain if different.
