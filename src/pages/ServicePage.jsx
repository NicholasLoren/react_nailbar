import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import { FeatureReel } from '../components/Video'
import { useInView } from '../hooks/useInView'
import { services, getService, getHero, servicePath } from '../data/services'
import { getClip } from '../data/videos'
import { pageSeo } from '../data/seo'
import NotFound from './NotFound'

const WHATSAPP = '256772054361'

const bookingLink = (svc) => `/contact?service=${encodeURIComponent(svc.booking)}`
const whatsappLink = (svc) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi The Nail Bar UG, I'd like to book: ${svc.booking}`)}`

const ArrowIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

function SectionLabel({ children }) {
  return <p className="text-xs tracking-[0.25em] uppercase font-medium mb-6" style={{ color: 'var(--accent)' }}>{children}</p>
}

function BookButtons({ svc, center = false }) {
  return (
    <div className={`flex flex-wrap gap-4 ${center ? 'justify-center' : ''}`}>
      <Link
        to={bookingLink(svc)}
        className="inline-flex items-center gap-3 px-7 py-4 rounded-full text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
        style={{ background: 'var(--accent)', boxShadow: '0 8px 30px rgba(196,154,138,0.35)' }}
      >
        Book {svc.title}
        <ArrowIcon />
      </Link>
      <a
        href={whatsappLink(svc)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-7 py-4 rounded-full border text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
        style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
      >
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 01-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 01-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 016.7 2.78 9.4 9.4 0 012.77 6.69c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0012.04.5C5.76.5.65 5.6.65 11.88c0 2 .52 3.96 1.52 5.69L.55 23.5l6.07-1.59a11.36 11.36 0 005.42 1.38h.01c6.28 0 11.39-5.1 11.39-11.38 0-3.04-1.18-5.9-3.34-8.05z" />
        </svg>
        WhatsApp Us
      </a>
    </div>
  )
}

function ServiceDetail({ svc }) {
  const { page } = svc
  const path = servicePath(svc)
  const clip = page.video ? getClip(page.video) : null
  const others = services.filter((s) => s.slug !== svc.slug)
  const fewPhotos = page.gallery.length <= 3
  const hero = getHero(svc)
  const hasPhotos = page.gallery.length > 0
  const hasWork = hasPhotos || clip

  const [heroRef, heroInView] = useInView()
  const [aboutRef, aboutInView] = useInView()
  const [stepsRef, stepsInView] = useInView()
  const [workRef, workInView] = useInView()

  return (
    <>
      <Seo path={path} {...pageSeo[path]} />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative pt-36 pb-20 overflow-hidden" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs tracking-wide" style={{ color: 'var(--text-3)' }}>
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:opacity-70 transition-opacity">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/services" className="hover:opacity-70 transition-opacity">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" style={{ color: 'var(--accent)' }}>{svc.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div className={`reveal-left ${heroInView ? 'in-view' : ''}`}>
              <SectionLabel>{svc.subtitle}</SectionLabel>
              <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] mb-8" style={{ color: 'var(--text-1)' }}>
                {page.h1}
              </h1>
              <p className="text-base leading-relaxed mb-10 max-w-xl" style={{ color: 'var(--text-2)' }}>{page.intro}</p>
              <BookButtons svc={svc} />
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-wide uppercase" style={{ color: 'var(--text-3)' }}>
                {['Open 7 days', 'Walk-ins welcome', 'The Cube, Kampala'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`reveal-right ${heroInView ? 'in-view' : ''} relative`}>
              <div className="overflow-hidden rounded-3xl shadow-2xl img-shine" style={{ aspectRatio: '4/5' }}>
                <img src={hero.src} alt={hero.alt} className="w-full h-full object-cover" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT + INCLUDED ──────────────────────────────────────── */}
      <section ref={aboutRef} className="py-28" style={{ background: 'var(--bg-elevated)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-5 gap-14 lg:gap-20 items-start">
          <div className={`lg:col-span-3 reveal ${aboutInView ? 'in-view' : ''}`}>
            <SectionLabel>About This Service</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl mb-8 leading-tight" style={{ color: 'var(--text-1)' }}>
              {svc.title} at The Nail Bar UG
            </h2>
            <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
              <p>{svc.description}</p>
              {page.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>

          <div className={`lg:col-span-2 reveal ${aboutInView ? 'in-view' : ''} delay-200 rounded-3xl p-8 sm:p-10 border`}
            style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
            <h3 className="font-display text-3xl mb-6" style={{ color: 'var(--text-1)' }}>What&apos;s Included</h3>
            <ul className="space-y-4 mb-8">
              {svc.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-2)' }}>
                  <svg className="h-4 w-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ color: 'var(--accent)' }} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed pt-6 border-t" style={{ color: 'var(--text-3)', borderColor: 'var(--border)' }}>
              Prices depend on your chosen finish and design. We always confirm the price before we begin.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ────────────────────────────────────────── */}
      <section ref={stepsRef} className="py-28" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Your Appointment</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: 'var(--text-1)' }}>What to Expect</h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.expect.map(([title, desc], i) => (
              <li key={title}
                className={`reveal ${stepsInView ? 'in-view' : ''} delay-${(i + 1) * 100} p-8 rounded-2xl border`}
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}>
                <span className="font-display text-4xl block mb-5" style={{ color: 'var(--accent)', lineHeight: 1 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans font-semibold text-sm mb-2" style={{ color: 'var(--text-1)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-3)' }}>{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── OUR WORK (only once the service has photos or a video) ── */}
      {hasWork && (
      <section ref={workRef} className="py-28" style={{ background: 'var(--bg-elevated)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <SectionLabel>Our Work</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl leading-tight" style={{ color: 'var(--text-1)' }}>
                {svc.title} by Our Technicians
              </h2>
            </div>
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-medium tracking-wide shrink-0 transition-opacity hover:opacity-60" style={{ color: 'var(--accent)' }}>
              View full gallery <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={`grid grid-cols-1 ${clip && hasPhotos ? 'lg:grid-cols-3' : ''} gap-5 items-start`}>
            {hasPhotos && (
            <div className={`${clip ? 'lg:col-span-2' : ''} grid ${fewPhotos ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'} gap-3`}>
              {page.gallery.map(({ src, alt }, i) => (
                <div key={src}
                  className={`reveal-scale ${workInView ? 'in-view' : ''} delay-${(i % 3 + 1) * 100} overflow-hidden rounded-2xl img-shine`}
                  style={{ aspectRatio: fewPhotos ? '3/5' : '1/1' }}>
                  <img src={src} alt={alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-spring" loading="lazy" />
                </div>
              ))}
            </div>
            )}
            {clip && (
              <div className={`reveal-scale ${workInView ? 'in-view' : ''} delay-300 w-full max-w-[300px] mx-auto ${hasPhotos ? 'lg:mx-0 lg:justify-self-center' : ''}`}>
                <FeatureReel clip={clip} />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      {/* Backgrounds keep alternating whether or not "Our Work" is shown */}
      <section className="py-28" style={{ background: hasWork ? 'var(--bg)' : 'var(--bg-elevated)' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <SectionLabel>Good to Know</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: 'var(--text-1)' }}>{svc.title} FAQs</h2>
          </div>
          <div className="space-y-3">
            {page.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl border px-6 py-5" style={{ background: hasWork ? 'var(--bg-elevated)' : 'var(--bg)', borderColor: 'var(--border)' }}>
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none text-sm font-semibold" style={{ color: 'var(--text-1)' }}>
                  <h3 className="font-sans text-sm font-semibold">{q}</h3>
                  <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-open:rotate-45"
                    style={{ background: 'var(--accent-muted)', color: 'var(--accent)' }} aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── OTHER SERVICES ────────────────────────────────────────── */}
      <section className="py-28" style={{ background: hasWork ? 'var(--bg-elevated)' : 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <SectionLabel>Explore More</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl" style={{ color: 'var(--text-1)' }}>Other Services</h2>
          </div>
          {/* Centred rows (2 / 3 / 4 per row) so any number of services stays tidy */}
          <div className="flex flex-wrap justify-center gap-4">
            {others.map((s) => (
              <Link key={s.slug} to={servicePath(s)}
                className="group relative block overflow-hidden rounded-2xl img-shine w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]"
                style={{ aspectRatio: '3/4' }}>
                <img src={getHero(s).src} alt={getHero(s).alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-spring" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-[11px] tracking-[0.2em] uppercase mb-1 font-medium" style={{ color: 'var(--accent)' }}>{s.subtitle}</p>
                  <h3 className="font-display text-xl text-white">{s.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden" style={{ background: 'var(--bg-muted)' }}>
        <div className="absolute right-0 top-0 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--accent)' }} />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Ready?</SectionLabel>
          <h2 className="font-display text-5xl sm:text-6xl mb-6 leading-tight" style={{ color: 'var(--text-1)' }}>
            Book Your {svc.title}
          </h2>
          <p className="mb-10 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
            The Cube, First Floor, Kampala · Mon–Sat 9 AM – 9 PM · Sun 9 AM – 7 PM
          </p>
          <BookButtons svc={svc} center />
        </div>
      </section>
    </>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const svc = getService(slug)
  if (!svc) return <NotFound />
  // key: reset scroll-reveal state when moving between service pages
  return <ServiceDetail key={svc.slug} svc={svc} />
}
