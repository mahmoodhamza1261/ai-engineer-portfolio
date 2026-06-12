# Hamza Mahmood — AI Engineer Portfolio

A single-page portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Editing content

All resume content (profile, experience, projects, skills, certifications) lives in
[`src/data/content.ts`](src/data/content.ts) — edit that file to update text without touching components.

Before deploying, update the placeholder links in that file:

- `profile.linkedin` — your real LinkedIn URL
- `profile.github` — your real GitHub URL
- `projects[].link` — links to live demos / repos for each project

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config needed. Click Deploy.
