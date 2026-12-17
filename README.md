# Viraj Jadhav · Portfolio

A personal portfolio for [@brutal-45](https://github.com/brutal-45), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and locally bundled Phosphor icons.

The profile and project details are based on the public GitHub profile and repositories. The project list is curated in `app/page.tsx`; repository and follower counts refresh from GitHub's public user API in the browser, with a sensible fallback if the API is unavailable.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

The `start` script binds to `0.0.0.0` and uses Render's `PORT` environment variable when available (default: `3000`).

## Deploy to Render

This repository includes a `render.yaml` Blueprint configuration.

1. Push the repository to GitHub.
2. In Render, choose **New +** and then **Blueprint**.
3. Select the GitHub repository and apply the Blueprint.

The configuration uses `npm ci && npm run build`, `npm start`, and Node.js 20. No application secrets are required.

## Structure

- `app/page.tsx` contains the portfolio, current focus, real project links, social links, and live GitHub profile counts.
- `app/globals.css` contains the responsive bento layout and visual styles.
- `app/layout.tsx` contains page metadata and Open Graph details.
- `public/` contains the locally bundled visual assets.

## Personalization

Update the profile copy and `featuredProjects` in `app/page.tsx`. The public GitHub API endpoint is configured for `brutal-45` in `GitHubStats`. Contact email: `creatorsports81@gmail.com`.
