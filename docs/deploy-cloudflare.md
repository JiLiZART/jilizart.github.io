# Cloudflare Pages — dual-language deploy

One Cloudflare Pages project (`jilizart-github-io`) serves both domains from one build.

| Domain      | Language | Served from |
|-------------|----------|-------------|
| artkost.dev | en       | `dist/`     |
| artkost.ru  | ru       | `dist/_ru/` |

- Build command `npm run build` builds twice: `SITE_LANG=en` into `dist`, `SITE_LANG=ru` into `dist/_ru`. Output directory: `dist`.
- `functions/_middleware.js` picks the build by hostname: a host ending in `.ru` is served from `/_ru`, anything else from `/`. The `/_ru` prefix never appears in URLs.
- Do not set `SITE_LANG` in the Cloudflare project settings; the build script sets it.

Local check:

```bash
npm run build
npx wrangler pages dev dist --ip 127.0.0.1 --port 8799
curl --resolve artkost.ru:8799:127.0.0.1 http://artkost.ru:8799/   # Russian
curl http://127.0.0.1:8799/                                         # English
```

Single-language build: `SITE_LANG=ru npx astro build`.
