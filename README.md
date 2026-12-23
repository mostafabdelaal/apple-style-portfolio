# Mostafa Abdelaal | Portfolio

[English](README.md) | [简体中文](README.zh-CN.md)

A personal portfolio built with Astro and Tailwind CSS.

## Stack

- Astro (static output)
- TypeScript
- Tailwind CSS
- Geist and Geist Mono fonts

## Local Development

Use Node.js 22.12 or newer.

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

No server adapter is required. Environment variables are needed only for the [contact form](#contact-form).

## Custom Domain

Add a domain in the Vercel project's **Settings > Domains**, then configure the DNS records shown there at your domain provider.

## Contact form

The form is hidden until it can deliver messages. To turn it on, create a [Resend](https://resend.com) account and set these environment variables in Vercel, then redeploy:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend |
| `CONTACT_TO` | Address that receives the messages |
| `CONTACT_FROM` | Sender on a domain verified in Resend |
| `PUBLIC_CONTACT_FORM` | `on` |

Messages are handled by `api/contact.ts`, which runs as a Vercel Function. `npm run dev` does not run it.

## Good to know

- **Projects** live in `src/data/project.ts`. Each one gets a card and a page at `/projects/<slug>`.
- **Sharing images** in `public/og/` are finished pictures (1200 by 630), one per project plus `home.png`. A new or renamed project needs a new picture named after its slug.
- **Security** has two halves: Astro writes a content policy into each page (`astro.config.mjs`), and `vercel.json` sets the response headers. A script, font or embed from another site stays blocked until it is added to the policy. This also blocks the Vercel toolbar on preview deployments.
