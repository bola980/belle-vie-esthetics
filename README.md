# Belle Vie Esthetics — Demo Website

A bespoke demo storefront for Belle Vie Esthetics, a Brazilian esthetics
studio in Natick, MA, led by co-founders Andreia Miranda and Christiane
Bertelli. Built from scratch as an editorial quiet-luxury atelier site.

## Stack

Next.js 16 (App Router, static export), React 19, Tailwind CSS 4,
Framer Motion. No backend. Booking links out to the studio GlossGenius page.

## Sections

1. Full-bleed editorial hero with booking actions
2. Studio manifesto with typographic credibility rows (BBB A rating)
3. Interactive spa treatment menu (5 underline-tab categories)
4. Dark "Find Your Focus" concern switcher band
5. Client notes carousel with BBB hallmark
6. Visit the Natick studio footer (address, hours, phone, Instagram)

## Build and deploy

```bash
npm install
npm run build   # static export to out/
```

The linked Vercel project auto-deploys on push to `main`.
Live: https://belle-vie-esthetics-jet.vercel.app

## Notes

- Booking: https://belleviebyandreiamiranda.glossgenius.com/
- Address: 182 W Central St, Suite 203, Natick, MA 01760
- Phone: (508) 330-1303
- Photography is licensed Pexels stand-in imagery until replaced with real
  studio photos at launch. No stock person is presented as an owner.
- The booking layer is built to add a second specialist link at launch
  (see `lib/booking.ts`).
- No injectables are offered or mentioned anywhere on the site.
