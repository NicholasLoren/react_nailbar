# Backlog

Open follow-ups for thenailbarug.com. Newest additions at the top of each section.

## Content needed from the salon

- [ ] **Lash extension photos**: real lash work. Add to `page.gallery` for
      `lash-extensions` in `src/data/services.js` (the page skips its "Our Work"
      section until it has photos) and to `src/data/gallery.js` with
      `category: 'lashes'` (the gallery's Lashes filter reappears automatically).
- [ ] **Eyebrow shaping photos**: same as above for `eyebrow-shaping` /
      `category: 'brows'`.
- [ ] **Pedicure photos**: only one real pedicure photo exists (`42.webp`, used as
      the hero). Add more to the `pedicures` gallery and `category: 'pedicures'`.
- [ ] **Review lash & brow page copy** in `src/data/services.js`. It is written
      generically with no techniques, lash types (classic/volume), durations or
      prices. Confirm or correct: "top-up after a few weeks", the aftercare advice,
      and the feature lists.
- [ ] **Review other service copy**: the acrylic FAQ's "refilled every two to
      three weeks", the artificial-nails page's focus on "nail extensions", and
      gallery category guesses for the new photos (aura nails appear on both Gel
      and Ombre).

## Business listings & ads (outside the code)

- [ ] **Google Search Console**: submit `https://thenailbarug.com/sitemap.xml`
      (13 URLs) and request indexing for every page, especially the 8 service pages.
- [ ] **Google Business Profile**: set hours to Mon–Sat 9 AM–9 PM, Sun 9 AM–7 PM
      so they match the website, and use the full address consistently.
- [ ] **Storefront sign** says Sunday opens 10 AM; the website says 9 AM. Update
      whichever is wrong.
- [ ] **Full address**: the site says only "The Cube, First Floor". The storefront
      shows unit 105. Add unit/street to the footer, contact page and `NailSalon`
      schema in `src/data/seo.js`.
- [ ] **Google Ads**: add sitelink assets (Book, Services, Gallery, About, plus
      service pages) and call/location assets. Point each ad group at its matching
      `/services/<slug>` page.

## Website

- [ ] **Sunday booking times**: the contact form offers slots up to 8 PM every day,
      but Sunday closes at 7 PM. Limit Sunday slots (e.g. to 6 PM).
- [ ] **Video audio**: check that no clip uses copyrighted trending TikTok music
      now that they play with sound on the site.
- [ ] **Gallery grid**: 26 photos leaves an incomplete last row (2 of 4 columns).
      Add or remove photos to fill it.
- [ ] **Instagram grid alt text** (Gallery page and footer) is generic
      ("Nail art photo N…"). Use descriptive alt text like the gallery's.
- [ ] **Lint issues that predate this work**: unused `StatCard`/`statsRef` in
      `src/pages/Home.jsx`, set-state-in-effect in `src/components/Navigation.jsx`,
      missing `options` dependency in `src/hooks/useInView.js`.
