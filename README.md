This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load the Geist font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on GitHub Pages

This project exports a static Next.js site to `out/`. GitHub Actions builds and deploys it to GitHub Pages whenever changes are pushed to `main`.

In the repository settings, enable GitHub Pages with **GitHub Actions** as the source.

## Deploy the app to Cloudflare Workers with OpenNext

The GitHub Pages deployment remains a separate static site. To deploy the server-rendered app and route handlers to Cloudflare Workers, connect this repository to a Workers project configured for OpenNext.

Configure the Cloudflare Worker build settings with:

- Build command: `npm run build:worker`
- Deploy command: `npm run deploy:worker`
- Preview command: `npm run preview:worker`

Keep the Pages workflow unchanged. Its `build:pages` command enables static-export settings and removes API routes for that build; the OpenNext build uses the normal server output.

Set these Worker variables and secrets before using authentication or database routes:

- `MONGODB_URI`
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `AUTH_TRUST_HOST=true`

The chat page currently connects to `http://localhost:5000`. Its separate Socket.IO server must be hosted at a public address and the client connection updated before chat can work in production.
