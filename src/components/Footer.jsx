import { useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { services, servicePath } from '../data/services'

const instagramImages = [
  '/images/gold-charm-nude-nails-01.webp',
  '/images/gold-charm-nude-nails-social.webp',
  '/images/red-french-tip-chrome-05.webp',
  '/images/red-stiletto-3d-flower-nails.webp',
  '/images/white-french-3d-flower-03.webp',
  '/images/burgundy-pink-floral-nails.webp',
  '/images/green-gold-chrome-nails.webp',
  '/images/white-glitter-french-ombre-02.webp',
  '/images/french-white-gold-floral-02.webp',
]
const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Book Now' },
]

const socials = [
  {
    href: 'https://www.instagram.com/the_nail_bar_ug',
    label: 'Instagram',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    href: 'https://www.tiktok.com/@thenailbarug1',
    label: 'TikTok',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.78a4.85 4.85 0 01-1.01-.09z"/>
      </svg>
    ),
  },
  {
    href: 'https://wa.me/256772054361',
    label: 'WhatsApp',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
]

const noopSubscribe = () => () => {}

export default function Footer() {
  // Prerendered HTML carries the build year; React swaps in the visitor's
  // current year right after hydration (no mismatch error).
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => __BUILD_YEAR__)

  return (
    <footer style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/images/nailbar_logo.webp" alt="The Nail Bar UG" className="h-9 w-auto" />
              <span className="font-display text-xl tracking-wide" style={{ color: 'var(--text-1)' }}>
                The Nail Bar <em className="not-italic text-gradient">UG</em>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: 'var(--text-3)' }}>
              Kampala's premier destination for luxury nail care and beauty, where every visit is an experience worth savoring.
            </p>

            {/* Instagram mini-grid */}
            <div className="grid grid-cols-3 gap-1.5 w-44 mb-4">
              {instagramImages.map((src, i) => (
                <a
                  key={i}
                  href="https://www.instagram.com/the_nail_bar_ug"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square overflow-hidden rounded-lg img-shine"
                >
                  <img src={src} alt={`Nail art photo ${i + 1} from The Nail Bar UG Instagram`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" />
                </a>
              ))}
            </div>
            <a href="https://www.instagram.com/the_nail_bar_ug" target="_blank" rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase font-medium transition-colors duration-200 hover:opacity-70"
              style={{ color: 'var(--accent)' }}>
              @the_nail_bar_ug →
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-8" style={{ color: 'var(--text-3)' }}>Explore</p>
            <ul className="space-y-4">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors duration-200 hover:opacity-70"
                    style={{ color: 'var(--text-2)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-8" style={{ color: 'var(--text-3)' }}>Services</p>
            <ul className="space-y-4">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link to={servicePath(svc)} className="text-sm transition-colors duration-200 hover:opacity-70"
                    style={{ color: 'var(--text-2)' }}>
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-8" style={{ color: 'var(--text-3)' }}>Visit Us</p>
            <ul className="space-y-5 text-sm" style={{ color: 'var(--text-2)' }}>
              <li className="leading-relaxed">The Cube, First Floor<br />Kampala, Uganda</li>
              <li><a href="tel:+256772054361" className="hover:opacity-70 transition-opacity">+256 772 054 361</a></li>
              <li><a href="mailto:info@thenailbarug.com" className="hover:opacity-70 transition-opacity">info@thenailbarug.com</a></li>
              <li style={{ color: 'var(--text-3)' }}>Mon – Sat · 9 AM – 9 PM<br />Sun · 9 AM – 7 PM</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'var(--text-3)' }}>
            © {year} The Nail Bar UG. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            {socials.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full transition-colors duration-200 hover:opacity-60"
                style={{ color: 'var(--text-3)' }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
