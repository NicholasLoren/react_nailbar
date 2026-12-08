import { useState, useEffect, useSyncExternalStore } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navigation from './Navigation'
import Footer from './Footer'
import BackToTop from './BackToTop'

const noopSubscribe = () => () => {}

export default function Layout() {
  // The prerendered HTML can't know the visitor's theme, so the server
  // snapshot is null. The inline script in index.html has already set the
  // right `dark` class before first paint; we read it back after hydration.
  const initialDark = useSyncExternalStore(
    noopSubscribe,
    () => document.documentElement.classList.contains('dark'),
    () => null,
  )
  const [choice, setDarkMode] = useState(null)
  const darkMode = choice ?? initialDark

  // New page → start at the top (unless the link targets a #section)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // 'instant': the site sets scroll-behavior: smooth, which would animate this
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    if (choice === null) return
    document.documentElement.classList.toggle('dark', choice)
    localStorage.setItem('darkMode', choice)
  }, [choice])

  return (
    <>
      {/* overflow-x-clip: content waiting to slide in (reveal-right etc.) must never widen the page */}
      <div className="min-h-screen flex flex-col overflow-x-clip" style={{ background: 'var(--bg)' }}>
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  )
}
