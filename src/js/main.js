// All of the site's behaviour, in plain JavaScript. Every page is complete HTML
// without it; each block below only acts on elements the page actually has.

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const root = document.documentElement
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Theme ───────────────────────────────────────────────────────────────────
$('[data-theme-toggle]').addEventListener('click', () => {
  const dark = root.classList.toggle('dark')
  try { localStorage.setItem('darkMode', dark) } catch { /* storage blocked */ }
})

// ── Header, mobile menu, back to top ────────────────────────────────────────
const header = $('#site-header')
const menu = $('#mobile-menu')
const menuButton = $('[data-menu-toggle]')
const backToTop = $('#back-to-top')

const onScroll = () => {
  header.toggleAttribute('data-scrolled', scrollY > 60)
  backToTop.toggleAttribute('data-visible', scrollY > 500)
}
addEventListener('scroll', onScroll, { passive: true })
onScroll()
backToTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }))

const setMenu = (open) => {
  header.toggleAttribute('data-open', open)
  menu.inert = !open
  menuButton.setAttribute('aria-expanded', open)
}
menuButton.addEventListener('click', () => setMenu(!header.hasAttribute('data-open')))
menu.addEventListener('click', (e) => { if (!e.target.closest('a')) setMenu(false) })
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.hasAttribute('data-open')) { setMenu(false); menuButton.focus() }
})
matchMedia('(min-width: 1024px)').addEventListener('change', () => setMenu(false))
// Back button can restore a page exactly as it was left, menu open and all
addEventListener('pageshow', (e) => { if (e.persisted) setMenu(false) })

$('[data-year]').textContent = new Date().getFullYear()

// ── Scroll reveal ───────────────────────────────────────────────────────────
// When a [data-reveal] element scrolls in, it and the .reveal* elements inside
// it (except those with their own [data-reveal]) get .in-view.
const REVEAL = '.reveal, .reveal-left, .reveal-right, .reveal-scale'
const revealer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    revealer.unobserve(target)
    target.classList.add('in-view')
    for (const el of $$(REVEAL, target)) {
      if (el.closest('[data-reveal]') === target) el.classList.add('in-view')
    }
  }
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
$$('[data-reveal]').forEach((el) => revealer.observe(el))

// ── Hero slideshow ──────────────────────────────────────────────────────────
const slideshow = $('[data-slideshow]')
if (slideshow) {
  const AUTOPLAY_MS = 5000
  const SWIPE_THRESHOLD = 60
  const track = $('[data-track]', slideshow)
  const dots = $$('[data-dot]', slideshow)
  let current = 0
  let startX = null
  let offset = 0
  let timer

  const place = () => { track.style.transform = `translateX(calc(${-current * 100}% + ${offset}px))` }
  // Restarts on every change, so a swipe or click always gets the full interval
  const schedule = () => {
    clearTimeout(timer)
    if (!reducedMotion) timer = setTimeout(() => goTo(current + 1), AUTOPLAY_MS)
  }
  const goTo = (i) => {
    current = (i + dots.length) % dots.length
    dots.forEach((d, n) => (n === current ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')))
    place()
    schedule()
  }

  const showSlides = () => slideshow.setAttribute('data-ready', '')
  if (document.readyState === 'complete') showSlides()
  else addEventListener('load', showSlides, { once: true })
  slideshow.addEventListener('pointerdown', showSlides, { once: true })

  $('[data-prev]', slideshow).addEventListener('click', () => goTo(current - 1))
  $('[data-next]', slideshow).addEventListener('click', () => goTo(current + 1))
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)))

  track.addEventListener('pointerdown', (e) => {
    startX = e.clientX
    clearTimeout(timer)
    track.style.transition = 'none'
    track.setPointerCapture(e.pointerId)
  })
  track.addEventListener('pointermove', (e) => {
    if (startX === null) return
    offset = e.clientX - startX
    place()
  })
  const endDrag = () => {
    if (startX === null) return
    const step = offset <= -SWIPE_THRESHOLD ? 1 : offset >= SWIPE_THRESHOLD ? -1 : 0
    startX = null
    offset = 0
    track.style.transition = ''
    goTo(current + step)
  }
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) track.addEventListener(type, endDrag)
  schedule()
}

// ── Videos ──────────────────────────────────────────────────────────────────
const play = (v) => v.play().catch(() => {})

// Reel cards preview muted on hover
$$('[data-hover-play]').forEach((v) => {
  const card = v.closest('a')
  card.addEventListener('mouseenter', () => play(v))
  card.addEventListener('mouseleave', () => { v.pause(); if (v.readyState) v.currentTime = 0 })
})

// Featured reels play muted while on screen, with a sound toggle
$$('[data-reel]').forEach((reel) => {
  const v = $('video', reel)
  const button = $('[data-sound]', reel)
  if (!reducedMotion) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play(v) : v.pause()), { threshold: 0.4 }).observe(v)
  }
  button.addEventListener('click', () => {
    v.muted = !v.muted
    if (v.paused) play(v)
    button.setAttribute('aria-pressed', !v.muted)
    button.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off')
    $('[data-icon-muted]', button).hidden = !v.muted
    $('[data-icon-sound]', button).hidden = v.muted
  })
})

// ── Lightbox (photos and videos) ────────────────────────────────────────────
// <dialog> gives us focus trapping, Escape and focus restore for free.
let lightbox
function buildLightbox() {
  const svg = (d) => `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg>`
  const arrow = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center transition-all duration-200 hover:scale-110 hidden sm:flex bg-white/10 text-white border border-white/10'
  const dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  dialog.innerHTML = `
    <div data-frame class="relative">
      <div data-media></div>
      <p data-title class="text-center mt-5 text-sm font-display text-white/60"></p>
      <button type="button" data-step="-1" aria-label="Previous" class="${arrow} left-0 -translate-x-14">${svg('M15 19l-7-7 7-7')}</button>
      <button type="button" data-step="1" aria-label="Next" class="${arrow} right-0 translate-x-14">${svg('M9 5l7 7-7 7')}</button>
      <div data-count class="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-white/60"></div>
    </div>
    <button type="button" data-close aria-label="Close" class="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white">${svg('M6 18L18 6M6 6l12 12')}</button>`
  document.body.append(dialog)

  let items = []
  let index = 0
  const show = (i) => {
    index = (i + items.length) % items.length
    const { href, dataset } = items[index]
    const isVideo = dataset.type === 'video'
    const media = document.createElement(isVideo ? 'video' : 'img')
    if (isVideo) {
      Object.assign(media, { poster: dataset.poster, controls: true, autoplay: true, playsInline: true })
      media.className = 'max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl aspect-[9/16] bg-black'
    } else {
      media.alt = dataset.title
      media.className = 'w-full max-h-[80vh] object-contain rounded-2xl'
    }
    media.src = href
    $('[data-frame]', dialog).className = isVideo ? 'relative' : 'relative max-w-5xl w-full'
    $('[data-media]', dialog).replaceChildren(media)
    $('[data-title]', dialog).textContent = dataset.title
    $('[data-count]', dialog).textContent = `${index + 1} / ${items.length}`
    $$('[data-step], [data-count]', dialog).forEach((el) => { el.hidden = items.length < 2 })
    dialog.setAttribute('aria-label', dataset.title)
  }

  dialog.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]')
    if (step) show(index + Number(step.dataset.step))
    else if (e.target.closest('[data-close]') || !e.target.closest('[data-frame]')) dialog.close()
  })
  dialog.addEventListener('keydown', (e) => {
    if (items.length < 2) return
    if (e.key === 'ArrowLeft') show(index - 1)
    if (e.key === 'ArrowRight') show(index + 1)
  })
  dialog.addEventListener('close', () => $('[data-media]', dialog).replaceChildren())

  return (group, item) => {
    items = $$('[data-lightbox-item]', group).filter((el) => !el.hidden)
    $$('video').forEach((v) => v.pause()) // only one clip should ever be heard
    show(items.indexOf(item))
    dialog.showModal()
  }
}
document.addEventListener('click', (e) => {
  const item = e.target.closest('[data-lightbox-item]')
  if (!item || e.ctrlKey || e.metaKey || e.shiftKey) return // let "open in new tab" work
  e.preventDefault()
  lightbox ??= buildLightbox()
  lightbox(item.closest('[data-lightbox]'), item)
})

// ── Gallery filter ──────────────────────────────────────────────────────────
const gallery = $('[data-gallery]')
if (gallery) {
  const filters = $$('[data-filter]', gallery)
  const cards = $$('[data-category]', gallery)
  filters.forEach((button) => button.addEventListener('click', () => {
    filters.forEach((f) => f.setAttribute('aria-pressed', f === button))
    let shown = 0
    for (const card of cards) {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter
      // every fifth visible photo is square
      if (!card.hidden) card.style.aspectRatio = shown++ % 5 === 0 ? '1/1' : '3/4'
    }
  }))
}

// ── Google Reviews widget ───────────────────────────────────────────────────
// Third-party script, so it's only fetched when the reviews are nearly on screen.
const reviews = $('[data-reviews]')
if (reviews) {
  const observer = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    observer.disconnect()
    const s = document.createElement('script')
    s.src = 'https://cdn.commoninja.com/sdk/latest/commonninja.js'
    document.head.append(s)
  }, { rootMargin: '800px 0px' })
  observer.observe(reviews)
}

// ── Booking form (sent over AJAX to EmailJS) ────────────────────────────────
// The __EMAILJS_*__ values are filled in by scripts/build.mjs from the
// VITE_EMAILJS_* environment variables.
const booking = $('[data-booking]')
if (booking) {
  const form = $('form', booking)
  const wrap = $('[data-form-wrap]', booking)
  const sending = $('[data-sending]', booking)
  const success = $('[data-success]', booking)
  const error = $('[data-error]', booking)

  // Service pages link here with ?service=…
  const preset = new URLSearchParams(location.search).get('service')
  if ([...form.service.options].some((o) => o.value === preset)) form.service.value = preset

  // No bookings in the past (en-CA formats a date as YYYY-MM-DD, in local time)
  form.date.min = new Date().toLocaleDateString('en-CA')

  const setSending = (on) => {
    sending.hidden = !on
    form.inert = on
    form.style.opacity = on ? 0.15 : ''
  }
  const showSuccess = () => { wrap.hidden = true; success.hidden = false; success.focus() }

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    if (data.b_address) return showSuccess() // silent bot reject
    // Google Ads "Book appointment" conversion. The browser only fires submit
    // once the required fields are valid, so empty forms aren't counted.
    window.gtag?.('event', 'conversion', { send_to: 'AW-11110504935/4KNyCIGuv8gdEOez87Ep' })
    error.hidden = true
    setSending(true)
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: __EMAILJS_SERVICE_ID__,
          template_id: __EMAILJS_TEMPLATE_ID__,
          user_id: __EMAILJS_PUBLIC_KEY__,
          template_params: {
            from_name: data.name,
            from_email: data.email,
            reply_to: data.email,
            phone: data.phone,
            service: data.service,
            preferred_date: data.date,
            preferred_time: data.time,
            message: data.message,
          },
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      form.reset()
      showSuccess()
    } catch (err) {
      console.error('Booking form:', err)
      $('[data-error-text]', error).textContent = 'Something went wrong. Please try again, or call or WhatsApp us on +256 772 054 361.'
      error.hidden = false
    } finally {
      setSending(false)
    }
  })

  $('[data-again]', success).addEventListener('click', () => { success.hidden = true; wrap.hidden = false; form.name.focus() })
}
