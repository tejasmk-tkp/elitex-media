# EliteX Media

A single-page Next.js site with a static production export. It uses TypeScript, Tailwind CSS, self-hosted Inter and Space Grotesk, and GSAP ScrollTrigger.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To validate and export:

```sh
npm run lint
npm run build
npm run typecheck
```

Serve the generated `out/` directory with any static web host. For a local production preview, run `python3 -m http.server 8000 --directory out` and open http://localhost:8000.

## Update content

- Edit `lib/site.ts` for the WhatsApp number, email, social URLs, services, prices and plan deliverables. Plan names and numeric INR prices feed both the cards and the WhatsApp messages.
- The supplied logo derivatives are in `public/brand/`. The favicon is in `app/favicon.ico`.
- To add a client, put the logo in `public/clients/` and add its name, `/clients/…` path and `approved: true` to the client array in `lib/site.ts` after approval. The section, navigation entry and trademark disclaimer follow the approved entries automatically.
- Development shows four neutral placeholders when there are no approved clients. Set `ELITEX_CLIENT_PREVIEW=false` to hide them. Production only renders real approved entries.
- Motion and responsive layout live in `components/motion.tsx` and `app/globals.css`. Pricing and client changes are made in configuration.
- Add production-domain metadata once the real domain is confirmed.

## GitHub Pages

Push the extracted source to a GitHub repository with a `main` branch. In **Settings → Pages**, set **Source** to **GitHub Actions**. Then run **Deploy to GitHub Pages** from the Actions tab once if the initial push happened before Pages was enabled. Future pushes to `main` automatically build and deploy the static export. The workflow configures the repository base path from GitHub Pages settings.
