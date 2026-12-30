
# Ashish Portfolio

Personal portfolio for Ashish Prajapati, built with React, TypeScript, Vite, Tailwind CSS, and a small Vercel serverless endpoint for Spotify activity.

## Features

- Responsive portfolio sections for hero, experience, projects, about, and contact.
- Light/dark theme with persisted preference.
- A full-year GitHub activity graph that fits without horizontal scrolling; small screens show two halves of the year.
- Spotify now-playing activity with a selected-song fallback, powered by server-side environment variables.
- Three flagship projects as highlights on the home page, a tiered `/projects` index (flagship, other selected work, earlier and retired), and a detail page per project at `/projects/<slug>`, all driven by `src/data/projects.ts`.
- An optional product film or product screenshot on a project page. Films add a share image and `VideoObject` structured data.
- Recent research and writing below Experience, plus a full `/research` index and individual working-paper or article pages.
- Experience with one short summary per role, plus education, driven by `src/data/experience.ts`.
- Name, headline, contact details, and availability live once in `src/data/profile.ts`; the pages, the SEO build, the résumé, and the share card all read them from there.
- View transitions between pages and themes, and a draggable cursor cat, all of which respect reduced motion.
- Self-hosted Geist and Caveat, with their licenses in `public/fonts`.
- A live visitor note at the end of the home page (“Congratulations, you are the 486th visitor of this site”): a past baseline of 485 (`src/data/site.ts`) plus one for each new visitor recorded by `/api/visitors`. A visitor is counted once per day using a salted hash, so no IP address is stored.
- Vercel-ready API route for `/api/spotify/now-playing`, and `vercel.json` rewrites so deep links such as `/projects/agentui` load.

## SEO

`npm run build` generates static HTML for the home page, `/projects`, `/research`, every project, and every research article. Each has its own title, description, canonical URL, Open Graph and Twitter tags, JSON-LD, and a crawlable no-JavaScript fallback (`scripts/seo-plugin.ts`). The build also writes `sitemap.xml`, `robots.txt`, and `404.html` (served with a real 404 status).

The site URL comes from `SITE_URL`, then Vercel's production domain, then the canonical `https://www.ashishprajapati.site` fallback. An empty `SITE_URL` does not override the fallback. The Google Search Console HTML verification file is in `public/` and is served unchanged from the site root after deployment. The optional `GOOGLE_SITE_VERIFICATION` variable supports the alternative meta-tag method.

### Add research or writing

Add an entry to `RESEARCH_NOTES` in `src/data/research.ts` with a unique slug, title, summary, display date, `createdAt` in `YYYY-MM-DD` format, kind, abstract or overview, sections, and references. A project link, paper PDF, social image, audio samples, comparison figures, and downloadable records are optional. Put local assets in `public/assets/` and link citations to reference IDs. `createdAt` and optional `modifiedAt` describe the actual content dates; set `publishedAt` only when the publication date is known. Update `modifiedAt` when making a significant content change.

The research index, three most recent home-page entries, article routes, crawlable fallbacks, structured data, and sitemap entries are generated from the same data. Entries sort by `publishedAt` when supplied, otherwise by `createdAt`. The build checks duplicate slugs, citation IDs, figures, project links, and local assets so a new entry does not silently create broken pages. A project can link to a note by setting its `researchSlug` in `src/data/projects.ts`.

A section can carry one `figure`: `bars` (a few systems over selectable measures, values from 0 to 1), `timeline` (steps on a valid-time axis), `pipeline` (inputs fused into ordered stages), or `table`. The build rejects bars outside 0–1, timeline facts off the axis, and rows with the wrong number of cells, and the crawlable fallback renders every figure as lists and tables. Every note needs a one-line `result`, which is what the home page and index show. Up to three `stats` appear as Key results above the abstract.

For the Pocket TTS working paper, regenerate its printable PDF after editing the note (Node with TypeScript stripping, `uv`, and Arial or DejaVu Sans are required):

```sh
node --experimental-strip-types --input-type=module -e "import { getResearchNote } from './src/data/research.ts'; process.stdout.write(JSON.stringify(getResearchNote('expressive-pocket-tts')));" | uv run --no-project --with 'reportlab==5.1.0' python scripts/render-research-paper.py --output public/research/expressive-pocket-tts/paper.pdf
```

Use `--site https://your-canonical-domain.example` when rendering if the canonical domain changes. A PDF is useful for sharing, but indexing or Google Scholar inclusion is not guaranteed. Supply a real `publishedAt` date after publication rather than inventing one.

Research pages without a custom image use the research index share card. Custom research social images must be 1200×630 PNGs; the build validates their dimensions. The Pocket TTS card uses the actual Happy sample's normalized waveform. Regenerate it after changing the paper title, summary, date, or sample:

```sh
node --experimental-strip-types --input-type=module -e "import { getResearchNote } from './src/data/research.ts'; process.stdout.write(JSON.stringify(getResearchNote('expressive-pocket-tts')));" | uv run --no-project --with 'pillow==13.0.0' python scripts/render-research-social.py --output public/assets/research/pocket-tts/social.png
```

For another entry, substitute its slug and output path. If it has no WAV sample, the generator creates a clean text-only card. To refresh the research index card after changing `RESEARCH_COLLECTION`:

```sh
node --experimental-strip-types --input-type=module -e "import { RESEARCH_COLLECTION } from './src/data/research.ts'; process.stdout.write(JSON.stringify(RESEARCH_COLLECTION));" | uv run --no-project --with 'pillow==13.0.0' python scripts/render-research-social.py --collection --output public/assets/research/social.png
```

### Add a project

Add an entry to `PROJECTS` in `src/data/projects.ts` and choose its `tier`. Flagships appear on the home page and need a `result`, a `stat`, and a 16:10 `cover` (see Previews in `DESIGN.md`); the build fails if there aren't exactly three. Say what you `built` separately from the `foundation` it stands on, and keep `status` honest (a service that is down is not Live). `metrics`, `shot`, `parts`, `decisions`, and `limits` are optional. When you remove or merge a project, add a redirect in `vercel.json`.

### Update the résumé and share card

The résumé takes its contact details, dates, and education from the site's data; its bullet points are in the script. It fails rather than spill onto a second page. Rerun both after changing `src/data/profile.ts`, `experience.ts`, or the flagship projects:

```sh
uv run --no-project --with reportlab --with fonttools --with brotli python scripts/render-resume.py
uv run --no-project --with pillow python scripts/render-og.py
```

### Add a project film

Set `video` on a project in `src/data/projects.ts` and put its files in `public/assets/projects/<slug>/`: an H.264/AAC MP4 with `+faststart`, a JPEG poster, and optionally a 1200×630 PNG `socialImage` for share cards. The build fails if a file is missing, the share image is the wrong size, or `uploadDate` and `seconds` are malformed. The film autoplays muted and loops without controls (`src/components/ProjectVideo.tsx`); clicking it pauses, and it waits on the poster when the visitor prefers reduced motion or has data saver on.

Ventmark's film is rendered by its own repository (`apps/video`, Remotion) at 1920×1080, 60 fps, about 24 MB. The site copy is re-encoded to 30 fps, about 6 MB, and the poster and share image are its final frame:

```sh
SRC=../suremrr/apps/video/out/ventmark-launch.mp4
OUT=public/assets/projects/ventmark
ffmpeg -i "$SRC" -c:v libx264 -preset slow -crf 24 -profile:v high -pix_fmt yuv420p -r 30 -c:a aac -b:a 128k -movflags +faststart -map_metadata -1 "$OUT/launch.mp4"
ffmpeg -ss 33.8 -i "$OUT/launch.mp4" -frames:v 1 -vf scale=1280:720:flags=lanczos -q:v 3 "$OUT/launch-poster.jpg"
ffmpeg -ss 33.8 -i "$SRC" -frames:v 1 -vf "scale=1200:675:flags=lanczos,crop=1200:630" "$OUT/social.png"
```

MusterBot's film comes from the same `apps/video` project; its web render (`musterbot-launch-web.mp4`, 60 fps, about 7 MB, already faststart) is copied as is. The poster is the "your own team of ai bots." frame at 2.5 s, and the share image is MusterBot's own site card (`apps/site/public/og.png` in its repository):

```sh
OUT=public/assets/projects/musterbot
cp ../suremrr/apps/video/out/musterbot-launch-web.mp4 "$OUT/launch.mp4"
ffmpeg -ss 2.5 -i "$OUT/launch.mp4" -frames:v 1 -q:v 4 "$OUT/launch-poster.jpg"
cp ../musterbot/apps/site/public/og.png "$OUT/social.png"
```

Dolphin's demo is the one on its own website, 1920×1080 at 60 fps, 5.5 MB, already faststart, so it is copied as is. The poster is a frame from the middle of the caller's sentence, and the share image is Dolphin's own site card reduced to a 256-color PNG:

```sh
SRC=../dolphin/dolphin-app/public
OUT=public/assets/projects/dolphin
cp "$SRC/demo.mp4" "$OUT/demo.mp4"
ffmpeg -ss 7.3 -i "$OUT/demo.mp4" -frames:v 1 -vf scale=1280:720:flags=lanczos -q:v 3 "$OUT/demo-poster.jpg"
ffmpeg -i "$SRC/og.jpg" -frames:v 1 -vf "split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none" "$OUT/social.png"
```

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Vercel Functions

## Getting Started

```bash
npm install
npm run dev
```

The site runs locally at the Vite URL printed in your terminal, usually `http://localhost:5173`. Vite serves the frontend only; use `vercel dev` when you need to exercise the serverless Spotify API locally.

## Environment Variables

Copy `.env.example` to `.env` if you want Spotify activity locally or on Vercel:

```env
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret_here
SPOTIFY_REFRESH_TOKEN=your_refresh_token_here
```

### Live visitor counter

The count needs a small key-value store. In the Vercel dashboard open **Storage**, add **Upstash Redis** from the Marketplace, and connect it to this project. That injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`, which `/api/visitors` reads (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work). Redeploy afterwards. The first recorded visit shows 486. Until the store is connected, the page shows the baseline, 485. Change `VISITOR_BASELINE` if the starting number should differ.

Spotify setup details are in `SPOTIFY_SETUP.md`. Without these values, the portfolio shows the selected song, “Finding Her” by Kushagra, Bharath, and Saaheal, labeled “On repeat.” Real Spotify activity takes precedence when available. Vite's frontend-only server also uses this fallback.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
```

## License

MIT
