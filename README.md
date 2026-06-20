# Nixon Rathinam — Portfolio

A premium, modern personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Live Demo

> Deployed via Vercel — see the published link.

## Tech Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animations & scroll reveals
- **Lucide React** + **React Icons** — icons
- **EmailJS** — contact form
- **shadcn/ui** — UI components
- **Vite** — build tool

## Sections

1. Hero — animated heading, profile card, stats
2. About — bio, skill bars, stat counters
3. Education — timeline
4. Skills — filterable tech stack grid
5. Services — service cards
6. Projects — 6 featured projects
7. Experience — internships, workshops, hackathons
8. Certifications — certificate cards
9. Achievements — animated counters
10. Contact — EmailJS form + contact info
11. Footer

## Features

- Dark / Light mode toggle
- Custom animated cursor
- Page loader animation
- Particle background (canvas)
- Scroll progress bar
- Section scroll-reveal animations
- Fully responsive (mobile, tablet, desktop)
- SEO meta tags + Open Graph

## Development

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm --filter @workspace/portfolio run dev

# Production build (Vercel)
pnpm --filter @workspace/portfolio run build:vercel
```

## Vercel Deployment

This repo is configured for Vercel deployment via `vercel.json` at the root.

1. Push this repo to GitHub
2. Import the GitHub repo in [vercel.com](https://vercel.com)
3. Vercel auto-detects `vercel.json` — no additional config needed
4. Click **Deploy**

## EmailJS Setup

To activate the contact form, replace the placeholders in `artifacts/portfolio/src/sections/Contact.tsx`:

```ts
await emailjs.send(
  'YOUR_SERVICE_ID',    // ← replace
  'YOUR_TEMPLATE_ID',   // ← replace
  { ... },
  'YOUR_PUBLIC_KEY'     // ← replace
);
```

Get your keys at [emailjs.com](https://emailjs.com).
