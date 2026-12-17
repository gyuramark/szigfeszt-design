# Agent notes — szigfeszt.sk

## Public publish root

- **`src/`** is the Cloudflare Pages output directory. Only public frontend assets may live there.
- See `.cursor/rules/src-public-only.mdc`. Do not place secrets, internal docs, or non-public material under `src/`.

## Environments

| Env | Website | Ticket shop (`CONFIG` / hostname detect) | Headers |
| --- | --- | --- | --- |
| Production | `https://szigfeszt.sk` (`main`) | `https://jegyek.szigfeszt.sk` | `headers/production/_headers` |
| Staging | `https://website-staging.szigfeszt.sk` (`staging`) | `https://jegyek-staging.szigfeszt.sk` | `headers/staging/_headers` (+ `X-Robots-Tag: noindex`) |

## Cloudflare Pages settings (operator)

- **Build command:** `bash scripts/select-headers.sh`
- **Build output directory:** `src`
- **Production branch:** `main`
- Custom domains: prod `szigfeszt.sk`, staging `website-staging.szigfeszt.sk`
