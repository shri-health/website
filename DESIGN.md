# DESIGN.md: Shri Health website

The design brief this site is built to. Adapted from the "Body Atlas" prompt the client supplied,
rewritten for a marketing website (no personal reports, no uploads, no login).

## Brand
- **Shri Health**: doctor-led home health care membership for older adults (60+) in Delhi NCR.
- Audience: older adults first, and their grown-up children who often choose and pay.
- Personality: calm, kind, trustworthy, quietly premium. Never clinical-cold, never cute.
- Brand inputs (the only things taken from the client's prototype): **logo**, **logo gold `#C49A45`**, **brand green `#0F4C49`**.

## Current layout
The home page follows the Dantora template (getlayers.ai): ink-in-water helix hero, picture trail, sideways services rail,
riding blocks, team rail, call-back card. See WEBSITE_GUIDE.md §4.

## Aesthetic family (earlier references)
Warm editorial × living 3D storybook.
- Style references (latest): fitosauna.com (grotesk, hairline grid, numbered rows, giant footer wordmark),
  kznostudio.com (giant kinetic type, dotted sphere, preloader), humanisedigital.com (particles, preloader),
  voyc.ai (italic-serif accents, system diagrams, pill labels). Content reference: the futuremed-lab preview of the HMaaS document.
- The story is told by **3D animation first**. A visitor who reads nothing should still understand it,
  like a picture book for a five-year-old.

## Design system
| Role | Value |
|---|---|
| Ground (page) | Ivory `#F7F4EC` |
| Surface (cards) | `#FFFFFF` |
| Line | `#E6E0D2` |
| Ink | `#15201E` |
| Ink soft | `#4E5956` (body copy) |
| Primary | Brand green `#0F4C49`, hover `#0B3A37` |
| Accent | Logo gold `#C49A45` (decorative; gold text uses `#7A5A1C`) |
| Lab (Body Atlas only) | Midnight green `#06201E`, scanner mint `#7FE3CF` |

- **Type:** Google Sans everywhere (headings 400, light and large). Sentence case. Eyebrows: small green uppercase.
- **Body and UI:** Geist, 17–18px body, never below 15px.
- Radius: panels 28px, cards 20px, inputs 14px, buttons pill.
- Shadows: one soft lift for floating UI chips only.

## Page sections (home)
1. **Nav**: logo left, 4 links, phone and "Book a visit" right. Floating, glassy. No text-size widget.
2. **Hero + story (pinned 3D stage)**: a miniature home in 3D. Grandpa sits in his armchair wearing a
   **screenless health band**. Six scroll steps, each one obvious without words:
   1. Grandpa feels tired: an amber heart bubble pulses above him.
   2. Ding-dong: the nurse walks in and takes a blood sample; the tube fills.
   3. The tube flies to the lab; the microscope works; ticks appear.
   4. The doctor walks in with the report and explains; the heart bubble turns green.
   5. The band glows and sends a ripple to the family's phone in another city: "Papa is doing well".
   6. Grandpa stands up and everyone claps. Healthy at home.
   One short caption per step (a sentence a child understands) plus a supporting line.
3. **Body Atlas (interactive, dark lab)**: a translucent, rotatable open-source human body against a
   midnight-green lab with mint scanner rings and soft particles. Body-system menu left, anatomy centre,
   panel right (stacked on phones). Clicking an organ, its menu item, Next or Back flies the camera to it,
   fades the rest and shows which Shri Health checks look after it (from the real lab panels), how often,
   and what a change can mean. "Start guided tour" and "Explore freely". Labelled **illustrative**.
4. **A year of care**: chart of every visit and review in a year.
5. **Plans**: switch between long-term and quarterly; the recommended plan drawn dark.
6. **For families**: one editorial quote block.
7. **FAQ**, **app download**, **enquiry form**.

## Anti-slop rules (hard)
- No icon-in-a-circle feature grids, no three identical icon cards.
- No all-caps tracked eyebrows; no "WORD — fragment" labels; no `→` appended to buttons.
- No tick-mark bullets on every list. Plain lists or dots.
- No lorem ipsum, no stock photos, no fabricated stats or claims (no "free visit", no "same day").
- Gold accents sparingly; no gradients as decoration (the 3D lab glow is the exception).
- Every 3D model is open source (CC0 or CC-BY) and credited on `/credits`.

## Motion principles (from the motion-graphics skill pack)
- Premium motion is one object turning into another (tube → lab sample → report → green heart).
- Stagger by a beat, never everything at once.
- Keep something gently alive during holds (breathing, band pulse, scanner ring).
- Respect reduced motion: jump between states, no idle loops.
