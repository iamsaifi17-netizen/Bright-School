# Bright Future Public School & College — Website

A complete, production-quality demo website for a fictional school
(**Bright Future Public School & College**, Haripur, KPK, Pakistan), built
with **Next.js 14 (App Router)**, **React**, **TypeScript**, and
**Tailwind CSS**.

> This is a demo/portfolio project. The school, staff, and testimonials are
> fictional; all photos are royalty-free stock/placeholder images.

## Pages

- Home — hero, admissions banner, welcome section, stats, previews
- About Us — history, mission, vision, core values
- Principal's Message
- Admissions — process, eligibility, documents, sample fees, inquiry form
- Academics — Play Group → Higher Secondary
- Faculty — teacher directory
- Gallery — filterable photo gallery with lightbox
- News & Events — announcements timeline
- Facilities
- Testimonials
- Contact — map embed, contact form, WhatsApp link

## Features

- Sticky navigation with mobile menu
- Site-wide search (client-side)
- Dark mode toggle (persisted to `localStorage`)
- Scroll-triggered animations, animated stat counters
- Floating WhatsApp button + back-to-top button
- Fully responsive, keyboard-accessible, semantic HTML
- SEO: per-page metadata, Open Graph tags, JSON-LD `School` schema,
  `sitemap.xml`, `robots.txt`, web manifest

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables
   are required.
4. Click **Deploy**.

## Project Structure

```
src/
  app/                 → routes (one folder per page)
  components/          → reusable UI components
  lib/data.ts          → all site content/copy in one place
```

To re-brand this template for a different school, most of what you need to
change lives in `src/lib/data.ts` and `src/app/layout.tsx` (metadata).

---
Designed & Developed by Muhammad Saifullah
