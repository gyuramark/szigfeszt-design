# SZIG Feszt 2027 website

Public marketing site for **szigfeszt.sk**, deployed on **Cloudflare Pages**. Ticket shop links point at the taggin.io shops on `jegyek*.szigfeszt.sk`.

## Layout

```
src/                      Cloudflare Pages publish root (public only)
  index.html
  assets/                 css, js, img, video
  _headers                generated at build from headers/{env}/
headers/
  production/_headers     prod security headers
  staging/_headers        staging + X-Robots-Tag: noindex
scripts/select-headers.sh Pages build helper
.cursor/rules/            AI: do not put non-public material in src/
AGENTS.md                 env + Pages operator notes
```

Open `src/index.html` locally, or serve `src/` with any static server.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `bash scripts/select-headers.sh` |
| Build output directory | `src` |
| Production branch | `main` |
| Production URL | `https://szigfeszt.sk` |
| Staging URL | `https://website-staging.szigfeszt.sk` |

Ticket links (hostname-detected in `src/assets/js/main.js`):

- Prod → `https://jegyek.szigfeszt.sk`
- Staging / `*.pages.dev` / localhost → `https://jegyek-staging.szigfeszt.sk`

## Tracking

GA4 **`G-E6EBDSE7R5`** (confirmed). No separate GTM container.

## What's inside `src/`

- One-page site (HU default; SK/EN via `assets/js/i18n.js`)
- Ticket section `#jegyek` — buy buttons use `CONFIG.TICKET_URL`
- Theme + language switcher, video hero, gallery

Fonts (Unbounded, Manrope) load from Google Fonts.
