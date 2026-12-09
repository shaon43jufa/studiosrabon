# studiosrabon.com

The Studio Srabon main site, rebuilt from scratch with [Astro](https://astro.build) (branch `claude`).
The look comes from the sibling repo `../srabon-ui`; content comes from `srabon-api`.

## Run on the PC

```bash
# once
cd ../srabon-ui && npm install
cd ../studiosrabon_main_git && npm install

# the API (for /book, news, FAQ and settings), in another terminal
cd ../srabon-api && .venv/Scripts/python manage.py runserver 8000

npm run dev        # http://localhost:4321
npm run build      # static files in dist/ (uses .env.production → api.studiosrabon.com)
npx astro build --mode development   # same, but reads the local API
```

Everything works offline: fonts, scripts and media are in the repo. With the API off, the site still builds; news is empty and the FAQ uses the fallback answers in `src/data/faq.ts`.

## Where things are

| Path | What |
|---|---|
| `src/pages/index.astro` | Home: loader → 1 First clouds → 2 Downpour → Selected work → 3 Two doors → 4 After the rain → 5 Your turn |
| `src/components/home/` | One file per home chapter |
| `src/data/work.ts` | The 12 public projects (titles, words, roles, credits) |
| `src/pages/work/[slug].astro` | Case pages |
| `src/pages/book.astro` | 3-step brief → `POST /v1/studio/briefs/` |
| `src/lib/api.ts` | Build-time reads (settings, news, FAQ) with offline fallbacks |
| `src/scripts/` | Ripple lens (OGL), page curtain, rain sound (Web Audio) |
| `public/media/` | Hero reel, hover loops, case cuts (built by `whoami/research/make_site_media.py`) |
| `src/assets/work/` | Posters and stills (Astro turns them into WebP) |

**Rules for media:** no artist names, song titles or title cards; no explicit lines; no real footage. The Canvas piece is cropped to hide its cover's title and artist name.

## Publishing

1. Push `srabon-ui` to GitHub as `shaon43jufa/srabon-ui`, branch `main`. The workflow needs it.
2. Merge `claude` into `main` and push. In repo Settings → Pages, set the source to "GitHub Actions".
3. `.github/workflows/deploy.yml` builds and publishes. `public/CNAME` keeps the studiosrabon.com domain.
4. News, FAQ and settings are read when the site is built. After posting news in the admin, rebuild: Actions → Deploy → "Run workflow".

Old addresses redirect: `/store`, `/auctions`, `/exhibitions`, `/boards`, `/announcements` and `/policy`.
`/stories` is not built yet. It waits for the old office's written OK to show the NGO films.
