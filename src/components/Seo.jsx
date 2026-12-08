import { useEffect } from 'react'
import { SITE_URL, DEFAULT_IMAGE, getFullTitle } from '../data/seo'

// The real <head> for every route is written statically at build time by
// scripts/prerender.mjs; that's what search engines and link-preview bots read.
// This component only keeps those same tags in step during client-side
// navigation, by updating them in place (never adding duplicates).
function setAttr(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export default function Seo({ title, description, path = '/', image = DEFAULT_IMAGE, imageAlt }) {
  useEffect(() => {
    const fullTitle = getFullTitle(title)
    const url = `${SITE_URL}${path === '/' ? '' : path}`
    const alt = imageAlt || fullTitle

    document.title = fullTitle
    setAttr('meta[name="description"]', 'content', description)
    setAttr('link[rel="canonical"]', 'href', url)
    setAttr('meta[property="og:url"]', 'content', url)
    setAttr('meta[property="og:title"]', 'content', fullTitle)
    setAttr('meta[property="og:description"]', 'content', description)
    setAttr('meta[property="og:image"]', 'content', image)
    setAttr('meta[property="og:image:alt"]', 'content', alt)
    setAttr('meta[name="twitter:title"]', 'content', fullTitle)
    setAttr('meta[name="twitter:description"]', 'content', description)
    setAttr('meta[name="twitter:image"]', 'content', image)
    setAttr('meta[name="twitter:image:alt"]', 'content', alt)
  }, [title, description, path, image, imageAlt])

  return null
}
