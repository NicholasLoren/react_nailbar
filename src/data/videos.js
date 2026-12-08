// Every clip is a 9:16 reel, web-encoded (H.264/AAC, faststart) with a WebP
// poster frame alongside it. `seconds` and `uploadDate` feed the VideoObject
// structured data in src/data/seo.js.
const clip = (slug, title, description, seconds, uploadDate) => ({
  slug,
  title,
  description,
  seconds,
  uploadDate,
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.webp`,
})

export const videoClips = [
  clip('manicure-pedicure-process', 'Inside the Salon: Manicure & Pedicure',
    'Watch our technicians at work at The Nail Bar UG in Kampala: cuticle care, filing, shaping and a fresh lilac manicure, start to finish.', 41, '2026-12-08'),
  clip('red-french-almond-nails', 'Red French Almond Nails',
    'Deep red French tips on long almond nails with a glossy nude base, done at The Nail Bar UG, Kampala.', 13, '2026-12-08'),
  clip('burgundy-marble-gold-nails', 'Burgundy Marble with Gold',
    'Burgundy marble nail art with gold detailing and nude accents, done at The Nail Bar UG, Kampala.', 18, '2026-12-08'),
  clip('milky-french-manicure', 'Milky French Manicure',
    'A soft milky-white French manicure on short natural nails, done at The Nail Bar UG, Kampala.', 15, '2026-12-08'),
  clip('black-white-french-mix-nails', 'Black & White French Mix',
    'Mix-and-match black and white French tips with tortoiseshell and floral accent nails, done at The Nail Bar UG, Kampala.', 14, '2026-12-08'),
  clip('nail-art-clip-01', 'Nail Art in Motion',
    'Nude nails with gold-trimmed French tips and a navy starburst accent, done at The Nail Bar UG, Kampala.', 16, '2026-08-19'),
  clip('nail-art-clip-02', 'Gel Polish Application',
    'Glossy white French gel nails finished at The Nail Bar UG, Kampala.', 20, '2026-08-19'),
  clip('nail-art-clip-03', 'Chrome Finish Detail',
    'Chrome French tips with gold accents on long almond nails at The Nail Bar UG, Kampala.', 14, '2026-08-19'),
  clip('nail-art-clip-04', 'Finishing Touches',
    'Soft nude almond nails with delicate white French detailing at The Nail Bar UG, Kampala.', 12, '2026-08-19'),
]

export const getClip = (slug) => videoClips.find((c) => c.slug === slug)
