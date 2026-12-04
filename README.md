# Steele Tech

Vite + React site for Steele Tech, an on-premises IT and cybersecurity practice. It presents fixed server plans, build configurators, care plans, and public advocacy pages. Vercel deploys the `main` branch.

Live site: [https://steele-tech.vercel.app](https://steele-tech.vercel.app)

## Run locally

```bash
npm ci
npm run dev
```

`npm run build` writes a static production bundle to `dist/`. `npm run preview` serves that bundle.

## Stack

- React 19 and Vite
- Tailwind CSS
- Quote form via Formspree (`@formspree/react`)
- Vercel Web Analytics and Speed Insights
- JetBrains Mono, self-hosted with `@fontsource/jetbrains-mono` (weights 400, 500, 700, and 800)

## Plans

Published server floors:

| Plan | Starting price |
| --- | --- |
| Desk Node | $1,850 |
| SOHO Vault | $5,500 |
| Home Core | $14,500 |

Mirrored storage add-ons, shared by both configurators: 4TB $200, 8TB $340, 16TB $500. Re-priced at quote; valid for 14 days.

## Privacy

We use privacy-friendly, cookie-free site analytics (Vercel) to see aggregate traffic. Steele Tech doesn't sell customer data.

Fonts are self-hosted. The site does not load `fonts.googleapis.com` or `fonts.gstatic.com`.

## License

MIT. See `LICENSE`.
