# The Nail Bar UG

The website at [thenailbarug.com](https://thenailbarug.com): plain HTML, Tailwind CSS and vanilla JavaScript. A small build script turns the templates into finished pages.

```sh
npm install
npm run dev      # opens on http://localhost:5173 or the next free port, rebuilds on save (refresh to see changes)
npm run build    # writes dist/ and checks every page, link and SEO tag
```

## Where things are

| To change | Edit |
| --- | --- |
| Wording and layout of a page | `src/templates/pages/*.html` |
| Header, footer, `<head>` | `src/templates/partials/`, `src/templates/layout.html` |
| Services (text, FAQs, photos) | `src/data/services.js`: each entry gets its own page |
| Gallery photos and videos | `src/data/gallery.js`, `src/data/videos.js` |
| Page titles, descriptions, structured data | `src/data/seo.js` |
| Other lists and photo alt text | `src/data/site.js` |
| Styles | `src/css/site.css`, `tailwind.config.js` |
| Menu, slideshow, lightbox, booking form | `src/js/main.js` |

Put new photos in `public/images` as `.webp`. The build makes the smaller phone sizes.

## Deploying

Netlify builds and publishes every push to `main`, using `netlify.toml`. If the build or its checks fail, the previous version stays live.

The booking form is sent through EmailJS and needs the three `VITE_EMAILJS_*` variables from `.env.example`: in `.env` locally, and in Netlify's environment variables.
