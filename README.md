# Belle Vie Esthetics

Parisian boutique demo website for **Belle Vie Esthetics** (182 W Central St,
Suite 203, Natick, MA 01760), built as a client preview for a B2B website sale.
The studio is co-run by Andreia Miranda and Christiane Bertelli.

- Live demo: deploy this repo to Vercel (see below)
- Stack: Next.js 16 + Tailwind CSS 4 + Framer Motion, static export
- Booking: GlossGenius (https://belleviebyandreiamiranda.glossgenius.com/)
- Phone: (508) 330-1303 (tel:+15083301303, sms:+15083301303)
- Instagram: @bellevienatick (https://www.instagram.com/bellevienatick/)

## Deploy to Vercel

New Vercel project from this repo, branch `main`, team BOLA-WEB. Set the
**Framework Preset to "Other"** (not Next.js) so Vercel runs `npm run build`
and serves the static export from `out` — the same pattern as
ivans-collision, color-matters-painting, and vienna-aesthetics. The Next.js
preset fails on static exports with `NEXT_NO_ROUTES_MANIFEST`.
`vercel.json` already pins the build command and output directory. No
environment variables are needed.

## Sections

1. Hero (badge, headline, dual CTAs, floating glass rating card)
2. Trust strip (BBB A rating, free consultations, MetroWest towns, free parking)
3. Signature Treatments (4 glass cards, expandable details)
4. Interactive Treatment Finder (3-step wizard with matched recommendation)
5. Client reviews (3 grounded testimonials)
6. Visual Results Showcase (4-tab before/after drag slider, stock imagery)
7. About Belle Vie (Andreia Miranda & Christiane Bertelli, treatment-room visual)
8. Location & Contact (dark section, hours, Instagram, email placeholder)
9. Footer

## Photography

All images are licensed stock from Pexels, self-hosted in `public/images/`.
They are stand-ins, not Belle Vie Esthetics' own photos.

- `hero.jpg` — Pexels 3985333, Gustavo Fring (facial treatment)
- `facial.jpg` — Pexels 5069493, Anna Shvets (clinical facial cream)
- `glow.jpg` — Pexels 7446675, Gustavo Fring (glowing skin close-up)
- `smooth.jpg` — Pexels, smooth radiant skin close portrait
- `lymphatic.jpg` — Pexels 3865562, Elina Fairytale (gua sha facial massage)
- `laser-smooth.jpg` — Pexels, smooth skin after IPL
- `treatment-room.jpg` — Pexels 6899542, Max Vakhtbovych (salon treatment room)

## Notes for the real site

- No portrait photos of Andreia or Christiane were supplied. The About section
  uses a treatment-room image and a BV monogram badge instead of a stock photo
  of a random person. Swap in real portraits when the business supplies them.
- The results showcase uses stock photography and is labelled illustrative.
  Swap in real studio photos (with consent) at launch.
- The Treatment Finder is client-side only. Booking goes to GlossGenius.
  Dual-specialist booking links (Christiane Bertelli also has a Vagaro listing
  at the same address) can be added easily at launch; see the BOOKING_URL
  notes in `app/page.tsx`, `components/Header.tsx`, and `components/Wizard.tsx`.
- No verified email address exists yet. The Visit section shows a clearly
  marked placeholder; unify it when the custom .com domain launches.
- Every treatment on this site is non-invasive skin and body care.
