import { Link } from 'react-router-dom'

const links = [
  { to: '/services', label: 'Our Services' },
  { to: '/gallery', label: 'Nail Art Gallery' },
  { to: '/contact', label: 'Book an Appointment' },
]

// Served by the host as /404.html (with a real 404 status) for unknown URLs,
// and rendered client-side for unknown in-app routes.
export default function NotFound() {
  return (
    <section className="pt-40 pb-32" style={{ background: 'var(--bg)' }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <p className="text-xs tracking-[0.25em] uppercase font-medium mb-6" style={{ color: 'var(--accent)' }}>404</p>
        <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] mb-8" style={{ color: 'var(--text-1)' }}>
          Page not found
        </h1>
        <p className="text-lg mb-12" style={{ color: 'var(--text-2)' }}>
          The page you're looking for has moved or doesn't exist. Here's where you might want to go instead:
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            style={{ background: 'var(--accent)', boxShadow: '0 8px 30px rgba(196,154,138,0.35)' }}
          >
            Back to Home
          </Link>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="inline-flex items-center px-7 py-4 rounded-full text-sm font-semibold tracking-wide border transition-all duration-300 hover:scale-105"
              style={{ color: 'var(--text-1)', borderColor: 'var(--border)' }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
