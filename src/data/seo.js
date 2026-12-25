import { services, servicePath } from './services.js'
import { videoClips, getClip } from './videos.js'
import { galleryItems } from './gallery.js'

export const SITE_URL = 'https://thenailbarug.com'
export const SITE_NAME = 'The Nail Bar UG'
export const DEFAULT_IMAGE = `${SITE_URL}/images/gold-charm-nude-nails-01.jpg`

export const pageLabels = {
  '/': 'Home',
  '/about': 'About',
  '/services': 'Services',
  '/gallery': 'Gallery',
  '/contact': 'Contact',
  ...Object.fromEntries(services.map((s) => [servicePath(s), s.title])),
}

export const pageSeo = {
  '/': {
    title: 'Luxury Nail Salon in Kampala',
    description:
      'Experience luxury nail care at The Nail Bar UG. Professional manicures, pedicures, acrylics, gel nails, lashes and brows at The Cube, Kampala.',
    imageAlt: 'Luxury nail art at The Nail Bar UG, Kampala',
  },
  '/about': {
    title: 'About Us',
    description:
      "Learn about The Nail Bar UG, our story, values, and why we're Kampala's favourite nail salon for luxury manicures, pedicures, and nail art.",
    image: `${SITE_URL}/images/5.jpg`,
    imageAlt: 'The Nail Bar UG team at work in Kampala',
  },
  '/services': {
    title: 'Nail Services in Kampala',
    description:
      'Discover our full range of luxury nail services in Kampala: manicures, pedicures, acrylic nails, gel builder nails, ombre nails, eyelash extensions, and eyebrow shaping.',
    image: `${SITE_URL}/images/french-white-gold-floral-02.jpg`,
    imageAlt: 'Manicure service at The Nail Bar UG, Kampala',
  },
  '/gallery': {
    title: 'Nail Art Gallery in Kampala',
    description:
      'Browse our portfolio of stunning nail art, gel manicures, acrylic extensions, pedicures, lash extensions, and beauty work at The Nail Bar UG in Kampala.',
    image: `${SITE_URL}/images/burgundy-pink-floral-nails.jpg`,
    imageAlt: 'Nail art portfolio at The Nail Bar UG, Kampala',
  },
  '/contact': {
    title: 'Book an Appointment',
    description:
      'Book your nail appointment at The Nail Bar UG in Kampala. Call +256 772 054 361 or fill out our online form. Open 7 days: Mon–Sat 9 AM – 9 PM, Sun 9 AM – 7 PM.',
    imageAlt: 'Book an appointment at The Nail Bar UG, Kampala',
  },
  // One landing page per service (src/templates/pages/service.html)
  ...Object.fromEntries(services.map((svc) => [servicePath(svc), {
    title: svc.page.seoTitle,
    description: svc.page.metaDescription,
    image: `${SITE_URL}/images/og/${svc.slug}.jpg`,
    imageAlt: `${svc.title} at The Nail Bar UG, Kampala`,
  }])),
}

export function getFullTitle(title) {
  return title ? `${title} | The Nail Bar UG` : 'The Nail Bar UG | Luxury Nail Salon in Kampala'
}

export function getBreadcrumbSchema(path, title) {
  if (path === '/') return null // a one-item trail says nothing
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      // Nested pages (/services/manicures) get every parent level as a crumb
      ...path.split('/').slice(1).map((_, i, parts) => {
        const p = `/${parts.slice(0, i + 1).join('/')}`
        return { '@type': 'ListItem', position: i + 2, name: pageLabels[p] || title, item: `${SITE_URL}${p}` }
      }),
    ],
  }
}

// ── Structured data ─────────────────────────────────────────────────────────
// Baked into every page's static HTML by scripts/build.mjs, so crawlers
// see it without running JavaScript. The WebSite node is what makes Google
// show "The Nail Bar UG" as the site name instead of the bare domain.
const BUSINESS_ID = `${SITE_URL}/#business`
const WEBSITE_ID = `${SITE_URL}/#website`

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['The Nail Bar', 'Nail Bar UG', 'thenailbarug.com'],
      inLanguage: 'en-UG',
      publisher: { '@id': BUSINESS_ID },
    },
    {
      '@type': 'NailSalon',
      '@id': BUSINESS_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/nailbar_logo.png`,
      image: [`${SITE_URL}/images/gold-charm-nude-nails-01.jpg`, `${SITE_URL}/images/5.jpg`],
      description:
        "Kampala's premier nail salon offering luxury manicures, pedicures, acrylic nails, gel nails, lash extensions, and eyebrow shaping at The Cube, First Floor.",
      telephone: '+256772054361',
      email: 'info@thenailbarug.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'The Cube, First Floor',
        addressLocality: 'Kampala',
        addressCountry: 'UG',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 0.3384357, longitude: 32.5850633 },
      // The salon's own Google Maps listing (same place as the contact page map)
      hasMap: 'https://www.google.com/maps?cid=1480600861607042701',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '21:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '09:00',
          closes: '19:00',
        },
      ],
      priceRange: '$$',
      currenciesAccepted: 'UGX',
      paymentAccepted: 'Cash, Mobile Money',
      areaServed: { '@type': 'City', name: 'Kampala' },
      sameAs: ['https://www.instagram.com/the_nail_bar_ug', 'https://www.tiktok.com/@thenailbarug1'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Nail & Beauty Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.description,
            url: `${SITE_URL}${servicePath(s)}`,
          },
        })),
      },
    },
  ],
}

// One WebPage node per route, tied to the WebSite/business above.
export function getPageSchema(path, meta) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  return {
    '@context': 'https://schema.org',
    '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : path === '/gallery' ? 'CollectionPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: getFullTitle(meta.title),
    description: meta.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: meta.image || DEFAULT_IMAGE,
    inLanguage: 'en-UG',
  }
}

// ── Videos ──────────────────────────────────────────────────────────────────
// Which clips each page shows, so their VideoObject markup sits on that page.
const pageVideos = {
  ...Object.fromEntries(services.filter((s) => s.page.video).map((s) => [servicePath(s), [s.page.video]])),
  '/': ['manicure-pedicure-process', 'red-french-almond-nails', 'burgundy-marble-gold-nails'],
  '/services': ['milky-french-manicure', 'manicure-pedicure-process', 'red-french-almond-nails', 'burgundy-marble-gold-nails'],
  '/gallery': videoClips.map((c) => c.slug),
}

export function getVideoSchema(path) {
  const slugs = pageVideos[path]
  if (!slugs) return null
  return {
    '@context': 'https://schema.org',
    '@graph': slugs.map(getClip).map((c) => ({
      '@type': 'VideoObject',
      name: c.title,
      description: c.description,
      thumbnailUrl: `${SITE_URL}${c.poster}`,
      contentUrl: `${SITE_URL}${c.src}`,
      uploadDate: `${c.uploadDate}T09:00:00+03:00`,
      duration: `PT${c.seconds}S`,
      publisher: { '@id': BUSINESS_ID },
    })),
  }
}

// ── Service pages ───────────────────────────────────────────────────────────
// A Service node (offered by the salon) plus the page's FAQs.
export function getServiceSchema(path) {
  const svc = services.find((s) => servicePath(s) === path)
  if (!svc) return null
  const url = `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: svc.title,
        serviceType: svc.title,
        description: `${svc.page.intro} ${svc.description}`,
        url,
        image: `${SITE_URL}/images/og/${svc.slug}.jpg`,
        provider: { '@id': BUSINESS_ID },
        areaServed: { '@type': 'City', name: 'Kampala' },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: svc.page.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }
}

// ── Gallery ─────────────────────────────────────────────────────────────────
export function getGallerySchema(path) {
  if (path !== '/gallery') return null
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    '@id': `${SITE_URL}/gallery#photos`,
    name: 'Nail art by The Nail Bar UG',
    image: galleryItems.map((g) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE_URL}${g.image}`,
      name: g.title,
      creditText: SITE_NAME,
      creator: { '@id': BUSINESS_ID },
    })),
  }
}

// Everything one page needs, in the order it is written into <head>.
export const getSchemas = (path, meta) => [
  siteSchema,
  getPageSchema(path, meta),
  getBreadcrumbSchema(path, meta.title),
  getServiceSchema(path),
  getVideoSchema(path),
  getGallerySchema(path),
].filter(Boolean)
