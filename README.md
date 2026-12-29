# website

Marketing website for **Shri Health**: doctor-led home health care for older adults in Delhi NCR.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, three.js / React Three Fiber, 
GSAP + ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are static)
npm run lint
```

## Read first

- [`WEBSITE_GUIDE.md`](./WEBSITE_GUIDE.md): architecture, folder map, motion and 3D systems, rules for changes.
- [`DESIGN.md`](./DESIGN.md): the design brief (palette, type, sections, anti-slop rules).

## Environment

```
NEXT_PUBLIC_SITE_URL=https://www.example.in   # final domain
RESEND_API_KEY=...                            # enquiry emails (optional; logs to console without it)
ENQUIRY_TO_EMAIL=team@example.in
ENQUIRY_FROM_EMAIL="Shri Health <site@example.in>"
```

## 3D models

All 3D models are open source (CC0 / CC-BY) and credited on `/credits` (see `src/content/credits.ts`).
