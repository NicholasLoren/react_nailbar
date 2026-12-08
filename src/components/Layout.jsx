import { useState, useEffect, useSyncExternalStore } from 'react'
import { Outlet } from 'react-router-dom'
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

  useEffect(() => {
    if (choice === null) return
    document.documentElement.classList.toggle('dark', choice)
    localStorage.setItem('darkMode', choice)
  }, [choice])

  return (
    <>
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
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
