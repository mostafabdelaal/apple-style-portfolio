# Mostafa Abdelaal | Portfolio

[English](README.md) | [简体中文](README.zh-CN.md)

A personal portfolio built with Astro and Tailwind CSS.

## Stack

- Astro (static output)
- TypeScript
- Tailwind CSS
- Geist and Geist Mono fonts

## Local Development

Astro 5.18 supports Node.js 18.20.8, 20.3.0 through 20.x, or 22 and newer. Node.js 22 or newer is recommended.

```bash
git clone https://github.com/mostafabdelaal/apple-style-portfolio.git
cd apple-style-portfolio
npm ci
npm run dev
```

The development server runs at `http://localhost:4321`.

## Production Build

```bash
npm run check
npm run build
npm run preview
```

Astro writes the static site to `dist/`.

## Deploy on Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New Project** and import `mostafabdelaal/apple-style-portfolio`.
3. Keep the detected Astro framework settings. The build command is `npm run build`, and the output directory is `dist`.
4. Deploy. Vercel creates a production URL and automatically builds future pushes to the production branch. Other branches and pull requests receive preview deployments.

No environment variables or server adapter are required.

## Custom Domain

Add a domain in the Vercel project's **Settings > Domains**, then configure the DNS records shown there at your domain provider.
