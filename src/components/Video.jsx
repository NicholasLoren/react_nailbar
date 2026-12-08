import { useState, useEffect, useCallback, useRef } from 'react'
import { useInView } from '../hooks/useInView'

const PlayIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
)

// ─── Full-screen player (with sound) ─────────────────────────────
export function VideoLightbox({ clips, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const prev = useCallback(() => setCurrent((c) => (c - 1 + clips.length) % clips.length), [clips.length])
  const next = useCallback(() => setCurrent((c) => (c + 1) % clips.length), [clips.length])

  // Only one clip should ever be heard: pause every other video on the page
  // (e.g. the homepage's featured reel with its sound turned on).
  useEffect(() => {
    document.querySelectorAll('video').forEach((v) => {
      if (!v.closest('[role="dialog"]')) v.pause()
    })
  }, [])

  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', fn)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', fn); document.body.style.overflow = '' }
  }, [onClose, prev, next])

  const clip = clips[current]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(10,8,9,0.96)' }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={clip.title}>
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <video
          key={clip.src}
          src={clip.src}
          poster={clip.poster}
          controls
          autoPlay
          playsInline
          className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl"
          style={{ aspectRatio: '9/16', background: '#000' }}
        />
        <p className="text-center mt-5 text-sm font-display text-white/60">{clip.title}</p>

        {clips.length > 1 && [
          { fn: prev, d: 'M15 19l-7-7 7-7', side: 'left-0 -translate-x-14', label: 'Previous video' },
          { fn: next, d: 'M9 5l7 7-7 7', side: 'right-0 translate-x-14', label: 'Next video' },
        ].map(({ fn, d, side, label }) => (
          <button key={d} onClick={fn} aria-label={label}
            className={`absolute top-1/2 -translate-y-1/2 ${side} w-11 h-11 rounded-full items-center justify-center transition-all duration-200 hover:scale-110 hidden sm:flex`}
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={d} /></svg>
          </button>
        ))}

        {clips.length > 1 && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.6)' }}>
            {current + 1} / {clips.length}
          </div>
        )}
      </div>

      <button onClick={onClose} aria-label="Close" className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

// ─── Reel card: poster, plays muted on hover, opens the lightbox ──
export function VideoCard({ clip, index = 0, onClick, compact = false }) {
  const [ref, inView] = useInView()

  return (
    <button
      ref={ref}
      onClick={onClick}
      aria-label={`Play video: ${clip.title}`}
      onMouseEnter={(e) => e.currentTarget.querySelector('video')?.play().catch(() => {})}
      onMouseLeave={(e) => {
        const v = e.currentTarget.querySelector('video')
        if (v) { v.pause(); v.currentTime = 0 }
      }}
      className={`reveal-scale ${inView ? 'in-view' : ''} delay-${(index % 4) * 100 + 100} group relative block overflow-hidden rounded-2xl img-shine focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] w-full shadow-lg`}
      style={{ aspectRatio: '9/16', background: 'var(--bg-muted)' }}
    >
      <video
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 transition-opacity duration-300 opacity-100 group-hover:opacity-0"
        style={{ background: 'linear-gradient(to top, rgba(10,8,9,0.7) 0%, transparent 50%)' }} />

      <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-90">
        <div className={`${compact ? 'w-10 h-10' : 'w-14 h-14'} rounded-full flex items-center justify-center shadow-lg`} style={{ background: 'rgba(255,255,255,0.9)', color: 'var(--accent)' }}>
          <PlayIcon className={`${compact ? 'h-4 w-4' : 'h-5 w-5'} ml-0.5`} />
        </div>
      </div>

      {!compact && (
        <div className="absolute bottom-0 left-0 right-0 p-5 text-left transition-opacity duration-300 group-hover:opacity-0">
          <p className="text-white text-sm font-display leading-snug">{clip.title}</p>
        </div>
      )}
    </button>
  )
}

// ─── Featured reel: plays muted while on screen, with a sound toggle ──
export function FeatureReel({ clip }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) v.play().catch(() => {}); else v.pause() },
      { threshold: 0.4 },
    )
    observer.observe(v)
    return () => observer.disconnect()
  }, [])

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !muted
    if (v.paused) v.play().catch(() => {})
    setMuted(!muted)
  }

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-black/5"
      style={{ aspectRatio: '9/16', background: '#000' }}>
      <video
        ref={videoRef}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={clip.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(10,8,9,0.75), transparent)' }} />
      <p className="absolute bottom-4 left-4 right-14 text-white text-sm font-display leading-snug">{clip.title}</p>

      <button
        onClick={toggleSound}
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        aria-pressed={!muted}
        className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ background: 'rgba(255,255,255,0.9)', color: 'var(--accent)' }}
      >
        {muted ? (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />
          </svg>
        )}
      </button>
    </div>
  )
}
