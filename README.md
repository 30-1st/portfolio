# Kymarli Fisher · Portfolio

Decision-focused portfolio for my AI product work: the calls I made, how I measured them, and what broke.

Live at https://mrfisher.pages.dev

## Stack

Astro 7, Tailwind CSS 4, self-hosted Inter, static output on Cloudflare Pages. Locked single screen on desktop, scrolling on phones. No analytics, no trackers, no client framework.

## Run locally

```sh
npm install
npm run dev
```

## Structure

- `src/data/projects.json`: every case study (decisions, evals, failures, lessons)
- `src/pages/work/[slug].astro`: the case study template
- Caedes Row eval pass lines live in its "How I measured it" panel
- `public/media/`: concept animations, labeled CONCEPT until real recordings replace them
