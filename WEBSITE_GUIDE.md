# Shri Health website: build guide

Give this file to any new session before changing the site. It explains how the site is built, why,
and the rules every change must follow, so new work sits on top of what exists instead of fighting it.
The visual brief is in [`DESIGN.md`](./DESIGN.md); read both.

---

## 1. What this is

Marketing website for **Shri Health**, a doctor-led home health care membership for older adults
(60+) and their families in Delhi NCR. No login or signup: the only conversions are the **enquiry
form**, **phone/WhatsApp**, and **app store links**.

- Framework: **Next.js 16.5 (App Router, Turbopack)**, React 19, TypeScript, Tailwind CSS v4.
- `cacheComponents` + `partialPrefetching` are on. Every page is fully static (`○` in the build).
- 3D: **three.js + @react-three/fiber** (no drei). Motion: **GSAP + ScrollTrigger** (`@gsap/react`)
  and **Lenis** smooth scrolling.
- Next 16 has breaking changes. Before using an unfamiliar API, read
  `node_modules/next/dist/docs/` (see `AGENTS.md`).

```bash
npm run dev      # http://localhost:3000
npm run build    # must pass with zero errors
npm run lint     # must pass with zero problems
npx tsc --noEmit # must pass
```

---

## 2. Folder map

```
src/
  app/                  routes (page.tsx per route), layout, sitemap, robots, manifest, OG image
    page.tsx            home: the section order is documented in a comment at the top
    how-it-works/ plans/ about/ contact/ privacy/ credits/
  actions/enquiry.ts    server action for the enquiry form (validation, honeypot, rate limit, email)
  config/site.ts        ALL business details: phone, email, URLs, app links, nav. Change here only.
  content/              ALL copy and data, typed. Pages never hard-code facts.
    story.ts            hero picture-book captions (6 steps)
    atlas.ts            Body Atlas systems: checks, frequency, camera focus
    care.ts             year rhythm (visits per year), care team, supported wearables
    plans.ts            plans, prices, lab panels, exclusions (also feeds JSON-LD offers)
    faqs.ts             FAQs (also feeds FAQPage JSON-LD)
    credits.ts          every open-source 3D model, author and licence
  lib/                  cn(), seo helpers + JSON-LD builders, enquiry zod schema
  components/
    ui/                 Button/ButtonLink, Section/SectionHeading, Label, Logo, Icon, AppStoreButtons
    layout/             SiteHeader, MobileMenu, NavLinks, SiteFooter, MobileActionBar, SmoothScroll
    motion/             gsap.ts (plugin registration), RevealText, Magnetic, SpotlightCard, Marquee, ScrollWords
    three/              models.ts (GLB loading, recolour, fit, bone attach), scrollStory.ts (scroll→progress)
    home-story/         HERO: pinned 3D picture-book story (scene/ = three.js world)
    body-atlas/         Body Atlas: interactive translucent body (AtlasScene) + UI (BodyAtlas)
    band/               pinned product moment for the screenless band
    sections/           every other home/inner-page section
    forms/EnquiryForm   client form (useActionState), works without JS
public/models/          optimised GLBs (meshopt). Originals in assets-src/models/ (not shipped).
.agents/skills/         motion-graphics skill pack (charlie947), installed at the client's request
```

**Rule of thumb:** copy in `content/`, business facts in `config/site.ts`, visuals in components.

---

## 3. Design system (summary; full brief in DESIGN.md)

Tokens live in `src/app/globals.css` under `@theme`. Tailwind's default palette is **reset**, so
only these colours exist:

| Token | Use |
|---|---|
| `ivory`, `ivory-2`, `surface` | page grounds and cards |
| `ink`, `ink-soft`, `ink-muted` | text (never lighter than `ink-muted`) |
| `green-50 … green-900` | brand green `#0F4C49` = `green-700` (actions) |
| `gold-100 … gold-700` | logo gold `#C49A45` = `gold-500` (accents); gold text = `gold-700` |
| `lab`, `lab-2`, `scan`, `amber` | Body Atlas dark lab only |
| `line`, `line-strong` | borders |

- Type: **Schibsted Grotesk** (display: `type-hero`, `type-h2`, `type-h3`, `font-display`), **Geist** (body/UI),
  **Geist Mono** (indices, data), **Newsreader italic** only via `.accent` for one emphasised phrase.
  Labels: `type-label` (tiny uppercase) inside `<Label>` (hairline + text). Body 17px.
- Radius: `rounded-sm` 6px, `rounded-md` 10px, `rounded-lg` 16px. Buttons are squared blocks with a round arrow tab (`ButtonLink`, `arrow={false}` to hide).
- Section labels: always `<Label>` (optionally `index="01"`). Content for the core sections lives in `content/hmaas.ts`.
- Headings that should animate in: `<RevealText text="…" className="type-h2" />`.

### Anti-slop rules (hard)
No icon-in-circle grids; no tick on every bullet; no `→` on buttons; no fabricated stats or claims
(e.g. "free visit", "same day"); no lorem; gradients only as the soft halos already used. If something
looks like a template, rethink it.

---

## 4. Revamp layout (branch `revamp`)

Content and section order follow the revamp reference (shri-health-flow.base44.app) and the
Shri Healthcare HMaaS document; colours are unchanged. Copy lives in `content/hmaas.ts` and
`content/plans.ts`. Headings use **Fraunces light** (`type-hero`, `type-h2`, `font-display`); body is Google Sans.

Navigation has exactly four pages: **Home**, **How it works**, **Subscriptions** (`/subscriptions`),
**Team & partner hospitals** (`/team`). Old `/plans`, `/about`, `/contact` redirect (server build only).

Every page ends with `sections/CtaSection` (`id="enquiry"`: helix behind, three steps, callback form).
The header pill, the mobile action bar and every hero link to `#enquiry`. Plan cards link to
`?about=<plan id>#enquiry`, which retitles the form for that plan (`content/topics.ts`, built from the plans).

| Page | Sections |
|---|---|
| Home | `home/Hero` (DNA helix, unchanged) → `ProblemSection` → `CareCircle` → `HowItWorks` + body scan → `PlansSection` → `HospitalsSection` → CTA |
| How it works | `PageHero` → `HowItWorks detailed` → `YearRhythm` → `FeatureColumns` → CTA |
| Subscriptions | `PageHero` → `PlansSection detailed` → `ComparisonTables` → `ScreeningPanels` → `Exclusions` → CTA |
| Team & partner hospitals | `PageHero` → `TeamSection` → `HospitalsSection detailed` → CTA |

Design rules for the revamp: fewer boxes. Prefer hairline rows and open columns to card grids; let one
visual carry each section (the alarm trace, the care circle, the year ribbons, the body scan).
**No photographs of people**: `public/images/photos` was removed; do not add images of real humans.
The plan cards (`PlanCard` + `PlansSection`: deal-in, price count-up, spotlight tilt) and the hero helix are deliberately unchanged.

## 5. 3D architecture

### Models (open source only)
- All models are CC0 / CC-BY from poly.pizza, listed in `content/credits.ts` and credited in small print on `/terms` (there is no credits page).
  **Adding a model = add it to credits.**
- Pipeline: download to `assets-src/models/`, then optimise:
  ```bash
  npx @gltf-transform/cli@4 optimize assets-src/models/X.glb public/models/X.glb \
    --compress meshopt --texture-compress webp --texture-size 512 --simplify false --palette false
  ```
  `--palette false` is required, otherwise material names are merged and recolouring breaks.
- Load with `useModel(name, { fit, recolor, skinned })` from `components/three/models.ts`:
  clones, fits to real-world metres, stands on y=0, and recolours by **material name** (characters
  use `Shirt`, `Pants`, `Hair`, `Skin`, …). Add new files to `MODEL_FILES`.
- Bones: GLTFLoader strips dots (`Fingers.R` → `FingersR`). Always use `findBone()` / `attachToBone()`.

### (Removed) hero story
The earlier 3D picture-book hero was removed at the client's request. Do not reintroduce animated
characters in the hero; the hero is intentionally still.

### Wristband (`components/band/BandScene.tsx`)
Built in code (no model file): a strap swept around a wrist-shaped oval (`strapGeometry`), a
RoundedBox sensor pod (gold frame, dark glass, heartbeat LED), a clasp, and a forearm that fades out
via an alpha gradient. Procedural `RoomEnvironment` lighting.

### Old hero notes (for history)
- `content/story.ts` (captions) ⇄ `scene/timeline.ts` (what happens at each progress value) ⇄
  `scene/layout.ts` (`shots`: one camera shot per step). **Keep all three in step.**
- Progress: `useScrollSteps` maps each `[data-step]` element to an integer; the scene eases toward it.
  React never re-renders on scroll (state lives in `createStoryStore`).
- Characters: two Quaternius CC0 rigs cloned into Dadaji, Nurse, Doctor, Daughter (`scene/Cast.tsx`),
  each with its own `AnimationMixer` and clips `Idle/Walk/Sitting/Clapping`.
- The screenless band is attached to Dadaji's `LowerArm.R` bone.

### Body scan (`components/body-scan/`)
- `BodyScan` (UI: lazy mount, live report list, 180° slider, drag to turn) + `BodyScanScene` (three.js).
- Body = CC-BY "Male base" as an x-ray fresnel shell; skeleton and nerves are procedural (merged geometry);
  heart, brain and kidneys are real models, thyroid/lungs/liver are glow volumes.
- A scan ring sweeps head to toe (8 s), then holds the finished report (3 s). Layers are faint below the
  line and lit above it. Report rows come from `scanStops` in `content/hmaas.ts` (`y` = height on the 1.75 m figure).
- Rotation is clamped to ±90°; idle, the body sways gently around where the visitor left it.

### Body Atlas (removed; for history)
- Body = CC-BY "Male base" with a fresnel shell shader. Heart, brain and kidneys are real models;
  liver, pancreas, thyroid, lungs and bones are labelled glow volumes. It is labelled **illustrative**.
- Camera focus and distance per system come from `content/atlas.ts`.

### Performance rules (do not break)
- Every Canvas is `next/dynamic` with `ssr:false` and mounts only when near the viewport
  (idle callback or IntersectionObserver). three.js is never in the first bundle.
- Pause rendering off-screen (`frameloop="never"`). Cap DPR (≤1.75) and drop it if frames are slow.
- Reuse geometries/materials; dispose what you create in `useEffect` cleanups.
- `react-hooks/immutability` is disabled **only** for three.js folders (see `eslint.config.mjs`),
  because per-frame mutation of GPU objects is correct there. Don't extend it to UI code.

---

## 6. SEO

- Per-page metadata through `pageMetadata()` in `lib/seo.ts` (canonical, OG, Twitter).
- JSON-LD: Organization + WebSite (layout), FAQPage (FaqList), Service + Offers (plans),
  BreadcrumbList (PageHero). Builders live in `lib/seo.ts`.
- `sitemap.ts`, `robots.ts`, `manifest.ts`, generated `opengraph-image.tsx`.
- All story/atlas text is real HTML, readable without WebGL.

---

## 7. Enquiry form

`components/forms/EnquiryForm.tsx` → `actions/enquiry.ts`. Zod schema shared in `lib/enquiry.ts`.
Email via Resend REST when these env vars are set (otherwise enquiries are logged to the server console):

```
RESEND_API_KEY=…        ENQUIRY_TO_EMAIL=team@…        ENQUIRY_FROM_EMAIL="Shri Health <site@…>"
NEXT_PUBLIC_SITE_URL=https://…
```

---

## 8. Before launch (client TODOs)

Search the code for `TODO(client)`: phone, WhatsApp, email, address, domain, app store links,
service area, whether the band is included in the price, and a legal review of `/privacy`.

---

## 9. How to add a section (checklist)

1. Put its copy in `content/`.
2. Build it in `components/sections/` with a **new** signature interaction (see §4 table, add a row).
3. Use `<Label>`, `RevealText` or `type-h2`, tokens only, and reduced-motion fallbacks.
4. Add it to `app/page.tsx` and update the order comment.
5. `npx tsc --noEmit && npm run lint && npm run build`, then check desktop **and** a 390px phone.


## Band and app story (replaces the Body Atlas)

- `components/vitals/VitalsStory.tsx` pins for 4 screen heights and walks five stages from `content/vitals.ts`: worn on the wrist → what it measures → a change shows in the body (heart turns amber) → the band signals the app → the Health Manager acts on priority. Text (left), 3D (`VitalsScene.tsx`) and the phone mock (right) all follow the same `stage`. On mobile the phone appears from stage 3 so it never hides the band.
- `components/vitals/BandModel.tsx` is the health band, modelled in code at real size (no open-source band was realistic enough: Poly Pizza watches are flat open straps; Poly Haven only has a retro Casio). The wrist position/direction in `VitalsScene.tsx` were measured from `body.glb` vertices.
- The services rail that follows is now "What more Shri Health provides".

## Photographs

- All photos live in `public/images/photos/`. Any of .webp/.jpg/.png/.avif works; next/image resizes them.
- **Page heroes are automatic:** `hero-about`, `hero-how-it-works`, `hero-plans`, `hero-contact`. `lib/photos.ts` → `heroPhoto()` checks at build time whether the file exists; if it does, `PageHero` shows it full-bleed behind a green scrim with white text, otherwise the plain ivory hero. Tune framing with the `position` argument (CSS object-position).
- **Home slots are wired by hand** in `content/home.ts`: `why.photos` (row of three, hidden when empty), `services.cards[].img` (set `tone: "image"`), `team.cards[].img`.
- Credit anything whose licence needs it in `content/credits.ts` → `photoCredits` (Pexels: none needed; Unsplash: photographer credit appreciated). They appear in the attribution line at the foot of `/terms`.
- The earlier Openverse/Wikimedia photos were removed as not professional enough. Unsplash/Pexels block automated downloads, so photos are added by hand (or via their official APIs with a key).
- The founder's name was removed from the site at client request (About page, `site.ts`, JSON-LD).


## Inner-page motion (`components/motion/Scroll.tsx`)

Pick the piece that fits the content; don't put the same fade on everything. All render their final state under reduced motion.

- `Stagger` — children marked `data-stagger` rise in one after another (FAQ, belief cards, care team, lists).
- `ImageReveal` — photo unveiled by a rising mask, then gentle parallax (`drift`); `radius` must match the container's corners.
- `StackSteps` — How it works "Getting started": a deck of sticky cards; each new step slides over the last, which shrinks and dims. Photos come from `photo("step-call" | "step-nurse" | "step-measure" | "step-plan")`; a missing photo shows a tinted panel.
- `BandFeature` (sections) — the health band: wrist photo (`band-wrist`) with floating readings, four tracked features and supported smartwatches. Falls back to a green panel without the photo.
- `YearBuild` — the year-of-care chart builds row by row (`data-row`, `data-bar`, `data-mark`).
- `PageHero` photos settle from a slight zoom and the text rises in (CSS keyframes `herozoom`, `heroup`).
- Plans cards deal in (and prices count up) only once scrolled into view.
