# Karyantra website

Next.js, React, GSAP and Lenis. The gearbox and the device pictures are rendered in Blender. Every page is prerendered as plain HTML, so search engines can read all of it.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Where to change things

| What | File |
| --- | --- |
| Phone, email, WhatsApp, city | `lib/site.ts` |
| All other page text, English and Marathi | `lib/ui.ts` |
| Services, service pages and FAQs | `lib/services.ts` and `lib/services.mr.ts` |
| Projects and case studies | `lib/work.ts` and `lib/work.mr.ts` (screenshots in `public/work`) |
| Clinics, colleges, service centres | `lib/industries.ts` (both languages) |
| Cost calculator sum | `lib/cost.ts` (explained in words in `lib/ui.ts`, `calc.how`) |
| Tools listed on the About page | `lib/stack.ts` |
| Colours, type and spacing | top of `app/globals.css` |

New services, projects and industries get their own page, menu links, sitemap entry and search tags automatically.

## Pictures

Everything in `public/render` comes from two Blender scripts in `render-src`. Run them from that folder:

```bash
blender -b --factory-startup -P gear.py -- mesh,bearing,edge,top 2400 160   # page header stills
blender -b --factory-startup -P gear.py -- loop 1440 72 168 0 180           # frames of the hero film
blender -b --factory-startup -P device.py -- sevapoint 2400 160             # a project on a laptop and phone
```

They write PNG files to `render-src/out`. Run `blend.js` so the film restarts without a jump. Convert the stills to WebP and the frames to MP4 (24 fps, one at 1440 px and one at 800 px), then put them in `public/render`. To add a project, save its desktop and phone screenshots in `public/work` and add a shot to `device.py`.

## Design rules

Black page, white wide type, and colour only from the pictures. Keep these out: arrows on buttons, cream backgrounds, italic accent words, sparkles, glowing blobs, small labels above headings, "beta" pills, rows of three icons or cards, coloured side lines, blinking dots, 01 02 03 numbering, dots between words, fade-in on scroll, cards inside cards, serif display fonts, tight letter spacing, invented numbers and two-word sentences.

## Two languages

English is at `/`, Marathi at `/mr`, with the same page addresses. Page layouts are in `views/` and shared; the files in `app/(en)` and `app/mr` only pick the language. When you add a service, project or industry, write both versions, or the Marathi page will show English text or fail to build.

## After going live

1. Buy a domain, connect it in Vercel and set `NEXT_PUBLIC_SITE_URL` to it (for example `https://karyantra.com`), then redeploy. Canonical links, the sitemap and share images follow it.
2. Add the site to Google Search Console, set the code it gives you as `GOOGLE_SITE_VERIFICATION` in Vercel, redeploy and submit `/sitemap.xml`.
3. Create a Google Business Profile with the same name, phone number and city. This matters most for local searches.
4. Ask real clients for Google reviews, and link to the site from your portfolios, LinkedIn and the projects you have built.
